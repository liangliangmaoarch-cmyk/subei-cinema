'use strict';
/* Material library and secondary UVs for the building. One linear-light
   atlas per arrangement. No model, scene or image is requested off-site. */
window.CinemaSurfaces = function(T, renderer, im, fresh) {
 const maps=new Map(), finishes=new Map(), stages=new Map(), v=T.Vector3;
 const anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
 const white=new T.DataTexture(new Uint8Array([255,255,255,255]),1,1,T.RGBAFormat);white.needsUpdate=true;
 const atlas={value:white}, influence={value:0};
 let model='', state='',env=null,key='', layout=0;
 const family={
 // metres per repeat, roughness, relief, metalness
  brick:[3.942,.753,.78,0],oldBrick:[1.83,.842,.51,0],walnut:[1.68,.49,.53,0],oak:[1.78,.53,.48,0],leather:[.95,.49,.73,0],
  plaster:[2.76,.83,.41,0],stone:[3.17,.74,.52,0],terrazzo:[1.64,.38,.24,0],
  linen:[.58,.89,.64,0],plush:[.74,.87,.78,0],tar:[2.83,.913,.54,0],pave:[2.88,.68,.58,0],
 };
 function image(id,data=false){
   if(!maps.has(id)){
    const t=new T.TextureLoader().load(im(id),fresh,undefined,()=>{});
    t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=data?Math.min(anisotropy,4):anisotropy;
    t.colorSpace=data?T.NoColorSpace:T.SRGBColorSpace;maps.set(id,t)
   }
   return maps.get(id)
 }
 function coat(mat,packed=false){
   mat.onBeforeCompile=s=>{
     s.uniforms.archIrradiance=atlas;s.uniforms.archEnable=influence;
     s.vertexShader='attribute vec2 archUv; varying vec2 vArchUv;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vArchUv=archUv;');
     s.fragmentShader='varying vec2 vArchUv; uniform sampler2D archIrradiance; uniform float archEnable;\n'+s.fragmentShader;
     if(packed){
       s.fragmentShader=s.fragmentShader.replace('#include <roughnessmap_fragment>',
        'vec3 archTex=texture2D(normalMap,vNormalMapUv).rgb; float roughnessFactor=clamp(roughness+.62*(archTex.b-.5),.14,1.);')
        .replace('#include <normal_fragment_maps>','vec2 archXY=(archTex.rg*2.-1.)*normalScale; normal=normalize(tbn*vec3(archXY,sqrt(max(.01,1.-dot(archXY,archXY)))));');
     }
     s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',[
       'if(archEnable>.01 && vArchUv.x>.00001){',
       'vec3 energy=texture2D(archIrradiance,vArchUv).rgb; energy=energy*energy*3.2;',
       'vec3 amb=reflectedLight.indirectDiffuse;vec3 direct=reflectedLight.directDiffuse;',
       'vec3 neutral=max(amb+direct,vec3(.001));',
       'vec3 ratio=clamp(neutral/max(diffuseColor.rgb,vec3(.025)),vec3(.018),vec3(2.38));',
       'vec3 variance=clamp(sqrt(ratio+.18),vec3(.52),vec3(1.46));',
       'vec3 specular=max(vec3(0.),outgoingLight-amb-direct-totalEmissiveRadiance);',
       'vec3 result=energy*diffuseColor.rgb*mix(vec3(1.),variance,.38)+specular*clamp(energy*1.6+.12,.11,1.)+totalEmissiveRadiance;',
       'outgoingLight=mix(outgoingLight,result,archEnable);}',
       '#include <opaque_fragment>'].join('\n'))
   };
   mat.customProgramCacheKey=()=>packed?'cinema-nr-v1':'cinema-s-v1';return mat
 }
 function metal(col=0xbd9359,roughness=.36,metalness=.72){
  const id='metal'+col+'/'+roughness+'/'+metalness;
  if(!finishes.has(id)){
   const mat=new T.MeshStandardMaterial({color:col,metalness,roughness,envMapIntensity:1.12});
   // Polished objects keep their live highlights and surroundings.
   finishes.set(id,mat)
  }
  return finishes.get(id)
 }
 function fabric(col,name,vertical=false,scale=0,roughness=null){
  const id=[col,name,vertical,scale,roughness].join('-');
  if(finishes.has(id))return finishes.get(id);
  const [unit,r,relief,metalness]=family[name],dp=new T.Color(col).multiplyScalar(1.727);
  const mat=coat(new T.MeshStandardMaterial({
    map:image('tex-'+name),color:dp,normalMap:image('tex-'+name+'-nr',true),normalScale:new T.Vector2(relief,relief),
    metalness,roughness:roughness??r,envMapIntensity:.41
  }),true);
  Object.assign(mat.userData,{grain:name,scale:scale||unit,vertical});
  finishes.set(id,mat);return mat
 }
 function timber(col,mode='wood',u=1,v=1){
  if(mode==='wood'||mode==='vertical')return fabric(col,((col>>16)&255)>=159?'oak':'walnut',mode==='vertical');
  if(mode==='tile')return fabric(col,'terrazzo');
  if(mode==='stucco')return fabric(col,'plaster');
  return fabric(col,mode)
 }
 function glass(opacity,color){
   const id='window'+opacity+color;
   if(!finishes.has(id)){
    let mat=new T.MeshStandardMaterial({color,transparent:true,opacity,side:T.DoubleSide,depthWrite:false,roughness:.092,metalness:.26,envMapIntensity:2.1});
    mat.userData.layer=4;mat.forceSinglePass=true;finishes.set(id,mat)
   }
   return finishes.get(id)
 }
 function sky(){
  if(env)return env;
  if(!renderer.capabilities.isWebGL2&&!renderer.extensions.has('OES_texture_half_float'))return null;
  const w=256,h=128,data=new Uint16Array(w*h*4);
  const panel=(u,k,a,b,d,e)=>Math.abs(u-a)<d&&Math.abs(k-b)<e;
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
   let u=i/w,k=j/h,x=(i+j*w)*4;
   let sky=k<.4?[.21,.164,.11]:k>.76?[.429,.395,.37]:[.16,.126,.096];
   if(panel(u,k,.22,.567,.085,.107)&&i%9>0&&j%21>0)sky=[2.94,3.67,4.96];
   if(panel(u,k,.62,.55,.122,.159)&&i%16>0)sky=[.69,.44,.28];
   if(panel(u,k,.8,.682,.081,.01)||panel(u,k,.47,.77,.098,.014))sky=[9,5.67,2.6];
   if(k>.6&&k<.648&&i%32<1)sky=[6,4,2.7];
   for(let c=0;c<4;c++)data[x+c]=T.DataUtils.toHalfFloat(sky[c]??1)
  }
  const t=new T.DataTexture(data,w,h,T.RGBAFormat,T.HalfFloatType);
  t.mapping=T.EquirectangularReflectionMapping;t.needsUpdate=true;
  const gen=new T.PMREMGenerator(renderer);
  env=gen.fromEquirectangular(t).texture;gen.dispose();t.dispose();return env
 }
 function begin(scene,id){
   // Keep alternative lightmaps only for the active physical building.
   // The browser still reuses the compressed WebPs when returning to a set.
   if(model!==id){
     atlas.value=white;
     for(const x of stages.values())x.dispose();
     stages.clear()
   }
   scene.environment=sky();model=id;key='';layout=0;influence.value=0
 }
 // Selection is tied to the erected set, including the position of the furniture.
 function use(n,mode){
   const next=model==='front'?(mode==='now'?'street':mode==='join'?'meeting':'entry'):
     model==='upper'?(mode==='now'?'loft':'floor'):
     model==='auditorium'?(mode==='past'?'past':mode==='light'?'bay':'garden'):
     mode==='talk'?'circle':'seats';
   if(next===key)return;key=next;
   const active=STAMPS[next];
   if(!active||active!==layout){atlas.value=white;influence.value=0;return}
   if(!stages.has(next)){
    const tex=new T.TextureLoader().load(im('light-'+next),()=>{
      if(key===next&&stages.get(next)===tex){atlas.value=tex;influence.value=1;fresh()}
    },undefined,()=>{});
    tex.colorSpace=T.NoColorSpace;tex.flipY=false;tex.minFilter=T.LinearFilter;
    tex.magFilter=T.LinearFilter;tex.generateMipmaps=false;stages.set(next,tex)
   }
   const t=stages.get(next);
   if(t.image?.width){atlas.value=t;influence.value=1}
   else{atlas.value=white;influence.value=0}
 }
 const STAMPS={"entry":1431552833,"seats":2144965079,"floor":99165305,"garden":2280974769,"circle":2144965079,"bay":2280974769,"past":2280974769,"loft":99165305,"street":1431552833,"meeting":1431552833};
 const basis=[['z','y'],['z','y'],['x','z'],['x','z'],['x','y'],['x','y']];
 // A deterministic shelf pack keeps both versions on the same coordinates. Narrow
 // profiles and far-off street facades use the live irradiance instead.
 function prepare(batches,box){
   let faces=[],hash=34781949;
   const code=x=>{hash=(Math.imul(hash,31)+Math.round(x*1000))>>>0};
   for(let b of batches.values()){
    if(b.geom!==box||b.mat.transparent||b.mat.isMeshBasicMaterial)continue;
    const {mat,transforms:ts}=b;
    const result=b.shapes=[];
    for(let k=0;k<ts.length;k++){
     const a=ts[k],sz=new v().setFromMatrixScale(a),cen=new v().setFromMatrixPosition(a);
     const side={sz,cen,pages:[]};result.push(side);
     if(!mat.customProgramCacheKey().startsWith('cinema'))continue;
     const cut=model==='front'&&(Math.abs(cen.x)>11.55||cen.z>14.87||sz.x>30);
     const under=model==='upper'&&cen.y< -3.5;
     for(let j=0;j<6;j++){
       let w=sz[basis[j][0]],h=sz[basis[j][1]],area=w*h;
       if(cut||under||area<.058||Math.min(w,h)<.043)continue;
       const face=side.pages[j]={w,h,id:faces.length};
       faces.push(face)
     }
    }
   }
   let size=model==='screen'?1024:2048, step=model==='screen'?40:26,gap=2;
   for(let i=0;i<25;i++,step*=.92){
    for(let f of faces){
     f.W=Math.max(2,Math.ceil(f.w*step));f.H=Math.max(2,Math.ceil(f.h*step));f.rot=f.H>f.W;
     f.bw=(f.rot?f.H:f.W)+2*gap;f.bh=(f.rot?f.W:f.H)+2*gap;
    }
    faces.sort((a,b)=>b.bh-a.bh||b.bw-a.bw||a.id-b.id);
    let x=0,y=0,h=0;
    for(let f of faces){
     if(x+f.bw>=size){y+=h;h=0;x=0}
     f.x=x+gap;f.y=y+gap;f.size=size;
     x+=f.bw;h=Math.max(h,f.bh)
    }
    if(y+h<size&&faces.every(f=>f.bw<size))break
   }
   for(const f of faces){code(f.w);code(f.h);code(f.x);code(f.y);code(f.id);code(f.rot?1:0)}
   layout=hash;return {layout,size,count:faces.length,step,model}
 }
 function bake(b){
   const {g,mat,transforms,shapes,geom}=b;
   const arr=transforms.length,count=arr*24,
     positions=new Float32Array(count*3),normals=new Float32Array(count*3),
     uv=new Float32Array(count*2),arch=new Float32Array(count*2),
     index=count>65535?new Uint32Array(arr*36):new Uint16Array(arr*36),q=new v(),normal=new T.Matrix3();
   const src=geom.attributes,geo=new T.BufferGeometry(),sz=mat.userData.scale;
   for(let k=0;k<arr;k++){
    const a=transforms[k],origin=k*24,side=shapes[k];
    normal.getNormalMatrix(a);
    const o=side.cen,du=o.x*.335+o.z*.442+o.y*.171,dv=o.x*.354-o.z*.236+o.y*.763;
    for(let j=0;j<6;j++){
     const [uAxis,vAxis]=basis[j],w=side.sz[uAxis],h=side.sz[vAxis],page=side.pages[j];
     for(let i=0;i<4;i++){
       const vt=j*4+i,id=origin+vt;
       q.fromBufferAttribute(src.position,vt).applyMatrix4(a).toArray(positions,id*3);
       q.fromBufferAttribute(src.normal,vt).applyMatrix3(normal).normalize().toArray(normals,id*3);
       let u=src.uv.getX(vt),v=src.uv.getY(vt);
       if(page){
         let s=(page.W-1)*u,t=(page.H-1)*(1-v);
         arch[2*id]=(page.x+.5+(page.rot?t:s))/page.size;
         arch[2*id+1]=(page.y+.5+(page.rot?s:t))/page.size
       }
       if(sz){
        const wood=mat.userData.grain==='oak'||mat.userData.grain==='walnut';
        const vert=wood&&(h>w*1.14||mat.userData.vertical&&h>w*.52);
        uv[2*id]=(vert?v*h:u*w)/sz+du;uv[2*id+1]=(vert?-u*w:v*h)/sz+dv
       }else{uv[2*id]=u;uv[2*id+1]=v}
     }
    }
    for(let i=0;i<36;i++)index[k*36+i]=geom.index.array[i]+origin
   }
   geo.setAttribute('position',new T.BufferAttribute(positions,3));geo.setAttribute('normal',new T.BufferAttribute(normals,3));
   geo.setAttribute('uv',new T.BufferAttribute(uv,2));geo.setAttribute('archUv',new T.BufferAttribute(arch,2));
   geo.setIndex(new T.BufferAttribute(index,1));geo.computeBoundingSphere();
   return new T.Mesh(geo,mat)
 }
 return {begin,use,prepare,bake,metal,fabric,timber,glass,coat,state:()=>({model,layout,key,on:influence.value})}
};

/* Depth-based contact shadows for the small furniture, subtle highlight
   roll-off and edge filtering. Reduced sampling while the lens is moving. */
window.CinemaOptics=function(T,renderer,canvas){
 let renderCount=0,triangles=0,enabled=renderer.capabilities.isWebGL2,soft;
 let mirror=null;
 const reflection=new T.PerspectiveCamera(),forward=new T.Vector3(),horizon=new T.Plane(),upward=new T.Vector3(0,1,0);
 function ground(src,cam,w,h,high,n,variant){
  const scale=Math.min(544/w,400/h,.52);
  const W=Math.max(16,Math.round(w*scale)),H=Math.max(16,Math.round(h*scale));
  if(!mirror||mirror.width!==W||mirror.height!==H){
   if(mirror)mirror.dispose();
   mirror=new T.WebGLRenderTarget(W,H,{type:T.UnsignedByteType,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,depthBuffer:true});
   mirror.texture.generateMipmaps=true; mirror.texture.colorSpace=T.SRGBColorSpace;
   uniforms.bounce.value=mirror.texture
  }
  uniforms.camToWorld.value.copy(cam.matrixWorld);
  uniforms.gloss.value=n===0?.04:n===4?.053:n===3?.203:n===6?.17:n===5?.114:.157;
  reflection.position.copy(cam.position);reflection.position.y*=-1;
  cam.getWorldDirection(forward);forward.y*=-1;
  reflection.up.set(0,1,0).applyQuaternion(cam.quaternion);reflection.up.y*=-1;
  reflection.lookAt(forward.add(reflection.position));reflection.updateMatrixWorld();
  reflection.far=cam.far;reflection.near=cam.near;
  const proj=reflection.projectionMatrix.copy(cam.projectionMatrix);
  horizon.set(upward,-.064).applyMatrix4(reflection.matrixWorldInverse);
  const {normal:k,constant:c}=horizon;
  const p=new T.Vector4(k.x,k.y,k.z,c);
  const farCorner=new T.Vector4(k.x<0?-1:1,k.y<0?-1:1,1,1).applyMatrix4(cam.projectionMatrixInverse);
  p.multiplyScalar(2./p.dot(farCorner));
  for(let j=0;j<4;j++)proj.elements[4*j+2]=p.getComponent(j)-proj.elements[4*j+3];
  reflection.projectionMatrixInverse.copy(proj).invert();
  renderer.setRenderTarget(mirror);renderer.render(src,reflection)
 }
 let target=null,ready=false,scene,camera,fullscreen,uniforms,live=true;
 const buffers=[null,null];
 const hdr=enabled&&renderer.extensions.has('EXT_color_buffer_float');
 function prepare(){
  ready=true;scene=new T.Scene();camera=new T.OrthographicCamera(-1,1,1,-1,.1,10);camera.position.z=1;
  uniforms={bounce:{value:null},gloss:{value:.16},camToWorld:{value:new T.Matrix4()},film:{value:null},distances:{value:null},clipping:{value:new T.Vector2()},lens:{value:new T.Vector2()},
   pixel:{value:new T.Vector2()},ambient:{value:.92},quality:{value:1},gain:{value:1.},lift:{value:0.}};
  const quad=new T.PlaneGeometry(2,2,1);
  const mat=new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms,
   vertexShader:'varying vec2 tex; void main(){tex=uv;gl_Position=vec4(position.xy,0.,1.);}',
   fragmentShader:[
    'varying vec2 tex;',
    'uniform sampler2D film,distances,bounce;uniform float gloss;uniform mat4 camToWorld;',
    'uniform vec2 pixel,clipping,lens;',
    'uniform float gain,ambient,quality,lift;',
    'float lum(vec3 c){return dot(c,vec3(.232,.692,.076));}',
    'float zeye(vec2 uv){float d=texture2D(distances,uv).r;return clipping.x*clipping.y/(clipping.y-d*(clipping.y-clipping.x));}',
    'vec3 point(vec2 uv){float z=zeye(uv);return vec3((2.*uv-1.)*lens*z,-z);}',
    'float cavity(vec2 uv){',
    'vec3 pos=point(uv);float eye=-pos.z; if(eye>32.)return 1.;',
    'vec2 dx=vec2(pixel.x,0.),dy=vec2(0.,pixel.y);',
    'vec3 a=point(uv+dx)-pos,b=pos-point(uv-dx),c=point(uv+dy)-pos,d=pos-point(uv-dy);',
    'vec3 n=normalize(cross((abs(a.z)<abs(b.z)?a:b),(abs(c.z)<abs(d.z)?c:d)));',
    'float R=clamp(.314+.016*eye,.304,.624),r=min(91.,R/(2.*eye*lens.y*pixel.y));',
    'float angle=6.28318*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));',
    'vec2 direction=vec2(cos(angle),sin(angle));',
    'float oc=0.;float taps=quality>.5?16.:8.;',
    'for(int i=0;i<16;i++){',
    ' if(float(i)>=taps)break;',
    ' float t=(float(i)+.58)/taps;',
    ' vec2 p=uv+pixel*direction*(1.31+r*t*t);',
    ' vec3 v=point(p)-pos; float sq=dot(v,v);',
    ' float against=dot(n,v)-.0022-.00049*eye;',
    ' float vis=clamp(against*inversesqrt(sq+.000085)-.084,0.,1.);',
    ' oc+=vis*max(0.,1.-sq/(R*R));',
    ' direction=vec2(-.73737*direction.x+.67549*direction.y,-.67549*direction.x-.73737*direction.y);',
    '}',
    'return clamp(1.-2.43*ambient*oc/taps,.32,1.);}',
    'vec3 shoulder(vec3 v){vec3 shoulder=max(v-.62,vec3(0.));return min(v,vec3(.62))+shoulder/(1.+shoulder*2.22);}',
    'void main(){',
    'vec2 u=tex,dx=vec2(pixel.x,0.),dy=vec2(0.,pixel.y);',
    'vec3 C=texture2D(film,u).rgb,L=texture2D(film,u-dx).rgb,R=texture2D(film,u+dx).rgb,U=texture2D(film,u+dy).rgb,D=texture2D(film,u-dy).rgb;',
    'vec3 M=(L+R+U+D)*.25;',
    'float edge=abs(lum(M)-lum(C))/max(.035,lum(C)+lum(M));',
    'vec2 tangent=vec2(lum(U)-lum(D),lum(L)-lum(R));tangent/=length(tangent)+.001;',
    'vec3 A=.5*(texture2D(film,u+pixel*tangent*.658).rgb+texture2D(film,u-pixel*tangent*.658).rgb);',
    'C=mix(C,mix(A,M,.34),clamp((edge-.034)*1.37,0.,.64));',
    'float shadow=cavity(u);C*=shadow*gain;',
    'vec3 view=point(u);vec3 world=(camToWorld*vec4(view,1.)).xyz;',
    'float floorMask=1.-smoothstep(.005,.013+.000054*view.z*view.z,abs(world.y));',
    'if(floorMask>.014&&gloss>.001){',
    ' vec2 reflected=vec2(1.-u.x,u.y);',
    ' float fres=1.-clamp(camToWorld[3].y/max(.01,length(view)),0.,1.);',
    ' float pattern=fract(sin(dot(floor(world.xz*318.),vec2(12.98,18.33)))*146.71);',
    ' vec3 soft=textureLod(bounce,reflected+vec2(.0,.00352)*(pattern-.5),2.23+1.114*fres).rgb;',
    ' vec3 edge=textureLod(bounce,reflected+vec2(.0019,.00236)*(pattern-.5),1.32).rgb;',
    ' vec3 spec=mix(edge,soft,.79);',
    ' float mixAmt=floorMask*gloss*clamp(.28+.99*fres,.0,1.)*(.81+pattern*.35);',
    ' C=mix(C,spec*shadow,mixAmt)+mixAmt*max(vec3(0.),spec-.37)*.56;',
    '}',

    'if(quality>.5){vec3 halo=vec3(0.);vec2 d=vec2(.33,.19);',
    'for(int k=0;k<8;k++){vec3 b=texture2D(film,u+pixel*d*(4.+3.*float(k))).rgb;',
    'halo+=min(vec3(2.),max(b-.81,vec3(0.)));d=mat2(-.737,-.676,.676,-.737)*d;}C+=halo*.013;}',
    'float brightness=lum(C);',
    'C=mix(C*vec3(.913,.976,1.068),C*vec3(1.028,1.01,.985),smoothstep(.014,.384,brightness));',
    'C=mix(vec3(lum(C)),C,1.06);',
    'C=shoulder(max(vec3(0.),C));',
    'C=pow(max(C,vec3(.00008)),vec3(1.06))+vec3(.0015,.0016,.0021)+lift;',
    'gl_FragColor=vec4(C,1.);',
    '#include <colorspace_fragment>',
    '}'
   ].join('\n')
  });
  fullscreen=new T.Mesh(quad,mat);fullscreen.frustumCulled=false;scene.add(fullscreen)
 }
 function draw(src,cam,high=true,n=0,variant=''){
  if(!enabled){renderer.render(src,cam);renderCount=renderer.info.render.calls;triangles=renderer.info.render.triangles;return}
  if(!ready)prepare();
  const ratio=high?1:Math.min(.86,Math.sqrt(737280/(canvas.width*canvas.height)));
  const w=Math.max(1,Math.round(canvas.width*ratio)),h=Math.max(1,Math.round(canvas.height*ratio)),slot=+high;
  target=buffers[slot];
  if(!target||target.width!==w||target.height!==h){
   if(target)target.dispose();
   const depth=new T.DepthTexture(w,h,T.UnsignedIntType);depth.minFilter=depth.magFilter=T.NearestFilter;
   target=new T.WebGLRenderTarget(w,h,{type:hdr?T.HalfFloatType:T.UnsignedByteType,depthBuffer:true,stencilBuffer:false,depthTexture:depth});
   if(!hdr)target.texture.colorSpace=T.SRGBColorSpace;
   target.texture.generateMipmaps=false;
   buffers[slot]=target;
  }
  uniforms.film.value=target.texture;uniforms.distances.value=target.depthTexture;
  let t=Math.tan(cam.fov*Math.PI/360);
  uniforms.clipping.value.set(cam.near,cam.far);uniforms.lens.value.set(t*cam.aspect,t);
  uniforms.pixel.value.set(1/w,1/h);uniforms.quality.value=high?1:0;
  uniforms.ambient.value=n===0?.81:.89;
  uniforms.gain.value=n===0?.948:n===6&&variant==='show'?.845:n===4&&variant==='past'?.832:.962;
  if(high||!mirror)ground(src,cam,w,h,high,n,variant);
  else{uniforms.camToWorld.value.copy(cam.matrixWorld);uniforms.gloss.value=0}
  renderer.setRenderTarget(target);renderer.render(src,cam);
  renderCount=renderer.info.render.calls;triangles=renderer.info.render.triangles;
  renderer.setRenderTarget(null);renderer.render(scene,camera)
 }
 return {draw,calls:()=>renderCount,faces:()=>triangles,enable(v){enabled=renderer.capabilities.isWebGL2&&v}}
};
