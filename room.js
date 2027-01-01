'use strict';
/* Spatial viewer. Units are metres. North is negative Z. Each set is a study
   of the architecture, with no panorama tracking and no remote scripts. */
window.CinemaViewer=function ({im,point,pass,note,lost,reduced}) {
 const T=window.THREE, el=document.getElementById('stage'),pins=document.getElementById('spots');
 if(!T)return null;
 let renderer;
 try{
   const surface=document.createElement('canvas');
   const settings={antialias:true,alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:false};
   const gl=surface.getContext('webgl2',settings)||surface.getContext('webgl',settings);
   if(!gl)return null;
   renderer=new T.WebGLRenderer({...settings,canvas:surface,context:gl})
 }catch(e){return null}
 const cn=renderer.domElement;el.replaceChildren(cn);
 const stageL=document.createElement('canvas');stageL.id='leftTime';stageL.hidden=true;stageL.setAttribute('aria-hidden','true');el.after(stageL);
 const slide=stageL.getContext('2d',{alpha:false});let states=null,pairing=false;
 const $=id=>document.getElementById(id),V=T.Vector3;
 const pi=Math.PI,tau=pi*2,limit=(v,a,b)=>Math.max(a,Math.min(b,v)),mix=(a,b,x)=>a+(b-a)*x;
 const mobile=()=>innerWidth<700||innerWidth<innerHeight*.8;
 cn.setAttribute('aria-label','三维建筑模型，可拖动环视，点击地面行走');
 cn.addEventListener('webglcontextlost',e=>{e.preventDefault();pause();lost()});
 renderer.outputColorSpace=T.SRGBColorSpace;
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
 renderer.shadowMap.autoUpdate=false;
 let camera=new T.PerspectiveCamera(64,1,.038,124),scene,pivot,ready=false,active=true,dirty=true,moving=false,
     chapter=-1,variant='design',modelId='',pitch=0,yaw=0,baseFov=64,zoom=1,focus='',eye=1.63,lift=0,
     aimTween=null,target=null,velX=0,velZ=0,headingAt=0,hints=[],nodes=[],portal,altitude,updateSet,bounds,blockers,
     routeFn,managePrint,chosenPrint='',spotsVisible=true,tweens=[],times=[],ambientStep=null,lastStep=0,lastTime=performance.now(),pinLock=false;
 const pressed=new Set(),clockPos=new V(),viewDir=new V(),coord=new V(),ray=new T.Raycaster(),pointer=new T.Vector2();
 let joy={x:0,y:0},drag=null,frameReq=0;
 const rayFloor=new T.Plane(new V(0,1,0),0);
 const geos={
  box:new T.BoxGeometry(),cyl:new T.CylinderGeometry(.5,.5,1,24),
  orb:new T.IcosahedronGeometry(1,1),sphere:new T.SphereGeometry(.5,12,9),
  plane:new T.PlaneGeometry(1,1),leaf:new T.IcosahedronGeometry(1,0),
  cone:new T.CylinderGeometry(.28,.5,1,24),cap:new T.SphereGeometry(.5,20,7,0,tau,0,pi/2)
 };
 const occluders=[],unitBox=new T.Box3(new V(-.5,-.5,-.5),new V(.5,.5,.5)),testRay=new T.Ray(),localRay=new T.Ray(),hitPoint=new V();
 function blocked(p){
   const distance=camera.position.distanceTo(p);
   if(distance<.75)return false;
   testRay.origin.copy(camera.position);testRay.direction.copy(p).sub(camera.position).normalize();
   for(const o of occluders){
     let parent=o.g;while(parent&&parent.visible)parent=parent.parent;
     if(parent||!testRay.intersectsBox(o.box))continue;
     localRay.copy(testRay).applyMatrix4(o.inv);
     if(!localRay.intersectBox(unitBox,hitPoint))continue;
     const dist=hitPoint.applyMatrix4(o.matrix).distanceTo(camera.position);
     if(dist>.11&&dist<distance-.31)return true
   }
   return false
 }
 const cacheTex=new Map(),cacheMat=new Map(),batches=new Map();
 const Y=new V(0,1,0),temp=new T.Object3D(),transform=new T.Matrix4(),qRot=new T.Quaternion();
 const renew=()=>{dirty=true;if(!frameReq && active&&!pairing)frameReq=requestAnimationFrame(tick)};
 const fresh=()=>{renderer.shadowMap.needsUpdate=true;renew()};
 let seed=10111;
 const random=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
 const finish=window.CinemaSurfaces(T,renderer,im,fresh),lens=window.CinemaOptics(T,renderer,cn);
 for(let geo of Object.values(geos))geo.setAttribute("archUv",new T.BufferAttribute(new Float32Array(geo.attributes.position.count*2),2));
 const white=0xfffbf3,metal=0x272321,walnut=0x583725,red=0x782729,gold=0xc49c60;
 function matter(v,lit=false){
  if(v&&v.isMaterial)return v;
  if(!lit&&(v===gold||v===0xb49463||v===0xb49566))return finish.metal(v,.365,.64);
  if(!lit&&(v===metal||v===0x282322))return finish.metal(v,.52,.61);
  const key=v+'/'+lit;
  if(!cacheMat.has(key)){
   let mm=lit?new T.MeshBasicMaterial({color:v}):finish.coat(new T.MeshLambertMaterial({color:v}));
   cacheMat.set(key,mm)
  }
  return cacheMat.get(key)
 }
 const bright=v=>matter(v,true);
 function group(g,x=0,y=0,z=0,ry=0){let a=new T.Group();a.position.set(x,y,z);a.rotation.y=ry;(g||scene).add(a);return a}
 function add(g,geom,m,x,y,z,w,h,d,rx=0,ry=0,rz=0){
  const mat=matter(m),key=g.id+'|'+geom.id+'|'+mat.id;
  if(!batches.has(key))batches.set(key,{g,geom,mat,transforms:[]});
  temp.position.set(x,y,z);temp.scale.set(w,h,d);
  if(rx&&rx.isQuaternion)temp.quaternion.copy(rx);else temp.rotation.set(rx,ry,rz);
  temp.updateMatrix();batches.get(key).transforms.push(temp.matrix.clone())
 }
 function build(){
  const metrics=finish.prepare(batches,geos.box);
  occluders.length=0;scene.updateMatrixWorld(true);
  for(let batch of batches.values()){
    const {g,geom,mat,transforms:a}=batch;
    // Wall, counter-height display, soffit and film-case boxes hide far-side labels.
    if(geom===geos.box&&!mat.transparent){
     for(let x of a){
      let matrix=new T.Matrix4().multiplyMatrices(g.matrixWorld,x);
      let size=new V().setFromMatrixScale(matrix);
      const dims=[size.x,size.y,size.z].sort((a,b)=>a-b);
      if(dims[2]<1.3||dims[1]<.67||dims[0]<.046)continue;
      occluders.push({g,matrix,inv:matrix.clone().invert(),box:unitBox.clone().applyMatrix4(matrix)})
     }
    }
    let me;
    if(batch.shapes)me=finish.bake(batch);
    else if(a.length===1){
     me=new T.Mesh(geom,mat);me.matrixAutoUpdate=false;me.matrix.copy(a[0])
    }else{
     me=new T.InstancedMesh(geom,mat,a.length);
     for(let i=0;i<a.length;i++)me.setMatrixAt(i,a[i]);me.instanceMatrix.needsUpdate=true;me.computeBoundingSphere()
    }
    me.receiveShadow=!mat.isMeshBasicMaterial && !mat.transparent;
    me.castShadow=me.receiveShadow&&geom!==geos.plane&&geom!==geos.leaf;
    if(mat.transparent)me.renderOrder=mat.userData.layer||1;
    g.add(me)
  }
  batches.clear()
 }
 const B=(g,x,y,z,w,h,d,m,...r)=>add(g,geos.box,m,x,y,z,w,h,d,...r);
 // Reusable chamfered joinery and softly curved individual seat backs.
 function R(g,x,y,z,w,h,d,r,m,ry=0,rx=0,bow=0){
  const edges=bow?7:5,tag=['bevel',w,h,d,r,bow].join(':');
  if(!geos[tag]){
   let geo=new T.BoxGeometry(1,1,1,edges,5,5);
   const {position,normal,uv}=geo.attributes,dim=new V(w,h,d),p=new V(),delta=new V(),t=new V();
   const radius=Math.min(.495*Math.min(w,h,d),r);
   for(let i=0;i<position.count;i++){
    p.fromBufferAttribute(position,i);
    delta.set(Math.max(0,Math.abs(p.x)-.0709)*Math.sign(p.x),Math.max(0,Math.abs(p.y)-.0999)*Math.sign(p.y),Math.max(0,Math.abs(p.z)-.0999)*Math.sign(p.z)).normalize();
    let ax=normal.getX(i),ay=normal.getY(i);
    for(let k of ['x','y','z'])t[k]=(Math.sign(p[k])*(dim[k]*.5-radius)+delta[k]*radius)/dim[k];
    if(bow){
     // Bend the upholstered back toward both shoulders and taper the lower corners.
     let u=t.x;if(Math.abs(p.x)<.48){u=p.x*.893;t.x=u}
     t.z-=(4*u*u*.87)*bow/d;delta.x+=delta.z*8*u*bow/w;
     if(t.y>.14)t.y-=Math.pow(Math.abs(t.x)*2,4)*.121;
     t.x*=.966+.068*t.y
    }
    position.setXYZ(i,t.x,t.y,t.z);
    delta.multiply(dim).normalize();normal.setXYZ(i,delta.x,delta.y,delta.z);
    const period=m?.userData?.grain==='plush'||m?.userData?.grain==='linen'?.68:1.62;
    uv.setXY(i,(ax?d*t.z:w*t.x)/period,(ay?d*t.z:h*t.y)/period)
   }
   geo.setAttribute('archUv',new T.BufferAttribute(new Float32Array(position.count*2),2));
   geo.computeBoundingSphere();geos[tag]=geo
  }
  add(g,geos[tag],m,x,y,z,w,h,d,rx,ry,0)
 }
 const C=(g,x,y,z,w,h,m,...r)=>add(g,geos.cyl,m,x,y,z,w,h,w,...r);
 const O=(g,x,y,z,w,h,d,m,...r)=>add(g,geos.orb,m,x,y,z,w,h,d,...r);
 const P=(g,x,y,z,w,h,m,ry=0,rx=0,rz=0)=>add(g,geos.plane,m,x,y,z,w,h,1,rx,ry,rz);
 const rod=(g,a,b,s,m,sw=s,round=false)=>{
  let p=new V(...a),q=new V(...b),dir=q.clone().sub(p),v=p.clone().lerp(q,.5);
  add(g,round?geos.cyl:geos.box,m,v.x,v.y,v.z,s,dir.length(),sw,qRot.setFromUnitVectors(Y,dir.normalize()))
 };
 const light=(g,x,y,z,col,i,r,d=1.8)=>{let m=new T.PointLight(col,i,r,d);m.position.set(x,y,z);g.add(m);return m};
 function setup(sky,sky2,hemi,col,power,at,look=[0,0,0],size=18,shadow=true){
  scene.background=new T.Color(sky);scene.fog=new T.FogExp2(sky2,.007);
  const baseLight=new T.HemisphereLight(sky,sky2,hemi),sun=new T.DirectionalLight(col,power);
  scene.add(baseLight,sun,sun.target);sun.position.set(...at);sun.target.position.set(...look);
  if(shadow){
   sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);
   Object.assign(sun.shadow.camera,{left:-size,right:size,top:size,bottom:-size,near:.1,far:70});sun.shadow.camera.updateProjectionMatrix();sun.shadow.bias=-.0008;sun.shadow.normalBias=.018;sun.shadow.radius=2;
  }
  return [baseLight,sun]
 }
 function canvas(id,w,h,paint,repeat=false){
  if(cacheTex.has(id))return cacheTex.get(id);
  let a=document.createElement('canvas');a.width=w;a.height=h;const ctx=a.getContext('2d');
  paint(ctx,w,h);let t=new T.CanvasTexture(a);t.colorSpace=T.SRGBColorSpace;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
  if(repeat)t.wrapS=t.wrapT=T.RepeatWrapping;cacheTex.set(id,t);return t
 }
 function tex(key){
  if(!cacheTex.has(key)){
   let t=new T.TextureLoader().load(im(key),fresh,undefined,renew);t.colorSpace=T.SRGBColorSpace;
   t.anisotropy=Math.min(renderer.capabilities.getMaxAnisotropy(),6);cacheTex.set(key,t)
  }
  return cacheTex.get(key)
 }
 function mapped(key,color=0xffffff,lit=true,params={}){
  let mp=typeof key=='string'?tex(key):key;
  const id='map-'+(mp.name||mp.uuid)+'_'+color+'_'+lit+JSON.stringify(params);
  if(!cacheMat.has(id)){
   const ctor=lit?T.MeshBasicMaterial:T.MeshLambertMaterial;
   cacheMat.set(id,new ctor({color,map:mp,side:T.DoubleSide,...params}))
  }
  return cacheMat.get(id)
 }
 // Keep the photographs uncropped, including the edges of the original certificates.
 const formats={history:562/727,past:1243/1063,oldflat:235/177,oldhall:232/178,picture:538/727,roof:1080/812,archive:720/1056};
 function art(g,key,x,y,z,w,h,ry=0,tint=0xffffff,rx=0){
  const ratio=formats[key];
  if(ratio){
   w=Math.min(w,h*ratio);h=w/ratio
  }
  P(g,x,y,z,w,h,mapped(key,tint),ry,rx)
 }
 function crop(key,id,area,ratio,fill='#20160f',fx=null,alpha=false){
  const w=1024,h=Math.round(w/ratio),k='crop:'+id;
  if(cacheTex.has(k))return cacheTex.get(k);
  const image=new Image(),ct=canvas(k,w,h,q=>{if(!alpha){q.fillStyle=fill;q.fillRect(0,0,w,h)}});
  image.onload=()=>{
    let q=ct.image.getContext('2d'),[x,y,a,b]=area;
    if(fx)fx(q,image,w,h,'before');
    q.drawImage(image,x*image.width,y*image.height,a*image.width,b*image.height,0,0,w,h);
    if(fx)fx(q,image,w,h,'after');ct.needsUpdate=true;fresh()
  };image.src=im(key);return ct
 }
 const {fabric,metal:alloy,timber}=finish;
 function grad(id,stops,type='radial'){
  return canvas('grad'+id,128,128,(q,w,h)=>{
   const a=type=='radial'?q.createRadialGradient(64,64,0,64,64,64):q.createLinearGradient(0,0,0,128);
   stops.forEach(([n,s])=>a.addColorStop(n,s));q.fillStyle=a;q.fillRect(0,0,w,h)
  })
 }
 function glass(alpha=.15,color=0xd7edf7){
  if(color>0x999999&&alpha<.39)return finish.glass(alpha,color);
  let k='glass'+color+alpha;if(!cacheMat.has(k)){let m=new T.MeshBasicMaterial({color,transparent:true,opacity:alpha,side:T.DoubleSide,depthWrite:false});m.userData.layer=4;cacheMat.set(k,m)}return cacheMat.get(k)
 }
 function flatfx(g,x,y,z,w,d,tone=0x1c0f07,op=.58,glow=false,ry=0){
   let key=glow?'spark':'fade',t=grad(key,[[0,'white'],[.45,'#ffffff97'],[1,'#ffffff00']]);
   const m=mapped(t,tone,true,{transparent:true,opacity:op,blending:glow?T.AdditiveBlending:T.NormalBlending,depthWrite:false});
   m.userData.layer=glow?3:1;P(g,x,y,z,w,d,m,0,-pi/2,ry)
 }
 const shadow=(g,x,z,w,d,y=.009,op=.6)=>flatfx(g,x,y,z,w,d,0x120a04,op);
 function glow(g,x,y,z,size,color=0xffba58,amount=.33){
  const id='halo'+color+'-'+amount;
  if(!cacheMat.has(id)){
   const tex=grad('flare',[[0,'white'],[.16,'#ffffff99'],[.48,'#ffffff30'],[1,'#ffffff00']]);
   cacheMat.set(id,new T.SpriteMaterial({map:tex,depthWrite:false,blending:T.AdditiveBlending,opacity:amount,color}))
  }
  const sp=new T.Sprite(cacheMat.get(id));sp.position.set(x,y,z);sp.scale.setScalar(size);sp.renderOrder=4;g.add(sp)
 }
 function letters(g,text,x,y,z,w,h,fg='#71231f',bg='#f5e7be',ry=0,face='serif',size=.7){
  let ratio=w/h,ph=Math.min(500,Math.round(1024/ratio)),pw=Math.round(ph*ratio),key=[text,w,h,fg,bg,face].join('_');
  const t=canvas(key,pw,ph,(q,w,h)=>{
   if(bg){q.fillStyle=bg;q.fillRect(0,0,w,h)}
   q.textAlign='center';q.textBaseline='middle';q.font='bold '+Math.round(size*h)+'px '+(face=='serif'?'"Songti SC",SimSun,serif':'Arial,sans-serif');q.fillStyle=fg;q.fillText(text,w/2,h*.52,w*.95)
  });
  P(g,x,y,z,w,h,mapped(t,0xffffff,true,bg?{}:{transparent:true,alphaTest:.12,depthWrite:false}),ry)
 }
 function tile(g,x,z,w,d,color=0xb4a187,y=0,t=1.05){
   const m=y<-.275&&y>-.35?fabric(color,'pave'):timber(color,'tile');
   B(g,x,y-.125,z,w,.25,d,m);
   const c=glass(.21,0x32271e);
   for(let i=-w/2+t;i<w/2-.02;i+=t)P(g,x+i,y+.001,z,.009,d,c,0,-pi/2);
   for(let i=-d/2+t;i<d/2-.02;i+=t)P(g,x,y+.001,z+i,w,.009,c,0,-pi/2)
 }
 function exhibit(g,key,x,y,z,w,h,ry=0,mat=0x67422b){
  let k=group(g,x,y,z,ry);B(k,0,0,0,w+.08,h+.08,.048,mat);B(k,0,0,.026,w,h,.02,0xf1e2c3);
  art(k,key,0,0,.038,w-.12,h-.12,0,0xf4e4d1)
 }
 function restrict(x1,z1,x2,z2){bounds=[x1,z1,x2,z2]}
 function solid(x,z,w,d,on=()=>true){blockers.push({x,z,w:w/2,d:d/2,on})}
 function portalSet(fn){portal=fn}
 function high(fn){altitude=fn}
 function toggle(fn){updateSet=fn}
 function positions(fn){routeFn=fn}
 function prints(fn){managePrint=fn;fn(chosenPrint)}
 function setPrint(key){chosenPrint=key;managePrint?.(key);renew()}
 function defer(t){times.push(t)}
 function animate(ms,cb,end){
  if(reduced){cb(1);end&&end();fresh();return}
  tweens.push({start:performance.now(),ms,cb,end});renew()
 }
 // A seated visit is independent of the public walk route. Both eye positions
 // and the small plan use the same rows as the meshes in CinemaSets.
 let chairRows=null,chairBeam=null,occupied=null;
 function auditoriumSeats(levels,project){chairRows=levels;chairBeam=project}
 function rowGrid(){return chapter===4&&variant==='past'?chairRows:null}
 function seated(tier,row,column,slide,reset=true){
   const rowData=rowGrid()?.[tier]?.[row],pt=rowData?.[column];
   if(!pt)return false;
   stop();cancel();occupied={tier,row,column,slide};
   if(reset){
    const [x,y,z]=pt,eyeLine=y+1.155,eyez=z+.033;
    camera.position.set(x,eyeLine,eyez);
    const d=Math.hypot(x,eyez+12.041);
    yaw=Math.atan2(x,eyez+12.041);
    pitch=Math.atan2(4.091-eyeLine,d);
    zoom=1;
   }
   chairBeam?.(slide);seatLens();fresh();
   return true
 }
 function seatLens(){
   if(!occupied)return;

   const w=innerWidth,h=innerHeight;
   // With the portrait controls below, lift the centre of projection
   // rather than changing the aim or pretending the eye is higher.
   const portrait=h>w&&w<=690;
   // Fixed lens on each device makes the change in apparent scale tangible.
   baseFov=portrait?85:w<h?74:61;
   if(portrait)camera.setViewOffset(w,h,0,Math.round(h*.117),w,h);
   else camera.clearViewOffset();
 }
 function leaveSeat(){
   if(!occupied)return;
   stop();cancel();occupied=null;chairBeam?.(-1);camera.clearViewOffset();place('home',0);fresh()
 }
 function clear(){
  occupied=null;chairBeam=null;chairRows=null;
  if(scene)scene.traverse(n=>{
    if(n.isInstancedMesh)n.dispose();
    if(n.isLight&&n.shadow)n.shadow.dispose();
    if(n.isMesh&&!n.isInstancedMesh&&!Object.values(geos).includes(n.geometry)&&n.geometry.dispose)n.geometry.dispose()
  });
  times.forEach(k=>clearTimeout(k));times=[];tweens=[];batches.clear();
  seed=10111;aimTween=target=null;nodes=[];portal=null;altitude=()=>0;updateSet=null;managePrint=null;routeFn=null;
  blockers=[];bounds=[-9,-12,9,12];scene=new T.Scene();pivot=group(scene)
 }
 const api=()=>({T,V,auditoriumSeats,root:pivot,scene,pi,tau,limit,mix,random,white,metal,walnut,red,gold,add,geos,B,R,C,P,O,rod,group,light,setup,matter,bright,canvas,tex,mapped,art,crop,timber,alloy,fabric,grad,glass,flatfx,shadow,glow,letters,tile,exhibit,restrict,solid,portalSet,high,toggle,positions,prints,animate,fresh,renew,defer,pass,note,chapter:()=>chapter,mode:()=>variant,mobile,here:()=>camera.position,stage:()=>modelId});


 function can(x,z,p=.195){
  const [l,n,r,s]=bounds;
  if(x<l||z<n||x>r||z>s)return false;
  return !blockers.some(b=>Math.abs(x-b.x)<b.w+p&&Math.abs(z-b.z)<b.d+p&&b.on())
 }
 function lineSafe(x,z,q,r){
   let n=Math.max(1,Math.ceil(Math.hypot(q-x,r-z)/.12));
   for(let j=1;j<=n;j++)if(!can(mix(x,q,j/n),mix(z,r,j/n)))return false;
   return true
 }
 function find(x,z){
  // Grid routing around the stair, exhibits and atrium; round corners only in clear space.
  const [l,n,r,s]=bounds,step=.245,a=camera.position,w=Math.ceil((r-l)/step)+1,h=Math.ceil((s-n)/step)+1;
  const cell=(x,z)=>Math.round((x-l)/step)+w*Math.round((z-n)/step),X=k=>l+k%w*step,Z=k=>n+Math.floor(k/w)*step;
  if(!can(x,z)){let found=false;
   outer:for(let d=.15;d<2.6;d+=.16)for(let k=0;k<16;k++){
    let u=x+Math.cos(k*pi/8)*d,v=z+Math.sin(k*pi/8)*d;
    if(can(u,v)){found=true;x=u;z=v;break outer}
   }if(!found)return null
  }
  if(lineSafe(a.x,a.z,x,z))return [[x,z]];
  const start=cell(a.x,a.z),q=new Int32Array(w*h),prev=new Int32Array(w*h).fill(-1);
  let head=0,tail=1,best=start,mind=Math.hypot(a.x-x,a.z-z);
  q[0]=start;prev[start]=start;
  while(head<tail){
   let j=q[head++],xj=X(j),zj=Z(j),d=Math.hypot(xj-x,zj-z);
   if(d<mind){best=j;mind=d;if(d<.19)break}
   for(let k of [j+1,j-1,j-w,j+w,j+w+1,j-w-1,j+w-1,j-w+1]){
    if(k<0||k>=w*h||prev[k]!==-1)continue;
    let u=X(k),v=Z(k);
    if(Math.abs(xj-u)>.4||!can(u,v,.22)||!can((u+xj)*.5,(v+zj)*.5,.22))continue;
    prev[k]=j;q[tail++]=k
   }
  }
  if(best===start||mind>1.8)return null;
  let a0=[];for(let j=best;j!==start;j=prev[j])a0.push([X(j),Z(j)]);
  let path=[],startP=[a.x,a.z];
  for(let j=a0.length-1;j>=0;){
   let k=0;while(k<j&&!lineSafe(...startP,...a0[k]))k++;
   path.push(startP=a0[k]);j=k-1
  }
  if(lineSafe(...startP,x,z))path.push([x,z]);
  return path
 }
 const nearest=(a,b)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a));
 function place(key='home',ms=650,then){
  const choices=routeFn?.(chapter,variant,mobile())||{};
  if(!choices[key])key='home';
  let [x,y,z,a,b,c,f=63]=choices[key];
  if(y==null)y=1.63+altitude(x,z);
  focus=key;zoom=1;pressed.clear();velX=velZ=joy.x=joy.y=0;target=null;
  let h=nearest(yaw,Math.atan2(x-a,z-c)),v=Math.atan2(b-y,Math.hypot(a-x,c-z));
  const prev=camera.position.clone(),dy=pitch,dx=yaw,df=baseFov;
  const jump=Math.hypot(prev.x-x,prev.z-z)>1.1&&!lineSafe(prev.x,prev.z,x,z);
  const apply=(t)=>{
   if(jump&&ms&&!reduced&&t<1){cn.style.opacity=String(.04+Math.abs(2*t-1)*.96);t=t<.5?0:1}else cn.style.opacity='';
   camera.position.set(mix(prev.x,x,t),mix(prev.y,y,t),mix(prev.z,z,t));pitch=mix(dy,v,t);yaw=mix(dx,h,t);baseFov=mix(df,f,t)
  };
  eye=y-altitude(x,z);lift=0;
  if(!ms||reduced){aimTween=null;apply(1);then&&then();renew()}
  else{aimTween={apply,start:performance.now(),ms:jump?Math.min(420,ms):ms,then};renew()}
 }
 function drawPins(list){
  pins.replaceChildren();nodes=[];
  for(const a of list){
   const b=document.createElement('button');
   b.type='button';b.className='spot'+(a.hot?' hot':'');b.innerHTML='<i></i><span></span>';b.lastElementChild.textContent=a.label;b.title=a.label;
   b.dataset.key=a.key;b.onclick=e=>{e.stopPropagation();point(a.key)};
   pins.append(b);nodes.push({b,a,p:new V(...a.pt),w:b.offsetWidth||117})
  }renew()
 }
 function pinUpdate(){
  if(!nodes.length)return;
  let used=[],w=innerWidth,h=innerHeight,cameraPos=camera.position;
  const ui=['action','station','state','tools','expand','move','progress','freebar'].map(id=>$(id).getBoundingClientRect()).filter(r=>r.height&&r.width);
  const diag=$('dialogue'),hasD=!diag.hidden,top=hasD?diag.getBoundingClientRect().top:h-96,hide=pinLock||!spotsVisible||!!aimTween;
  for(const n of nodes){
   const {b,p,a}=n;
   if(hide){b.hidden=true;continue}
   coord.copy(p).project(camera);
   if(coord.z>1||coord.z<0||Math.abs(coord.x)>1.02||Math.abs(coord.y)>.96||p.distanceTo(cameraPos)>(a.far||42)||blocked(p)){b.hidden=true;continue}
   let x=Math.round((1+coord.x)*w*.5),y=Math.round((1-coord.y)*h*.5);
   const l=x+n.w+4>w||a.left&&x>n.w;
   const a0=l?x-n.w+17:x-17;
   if(a0<2||a0+n.w>w-2||y<58||y>top-20||used.some(([q,r,f])=>Math.abs(y-r)<50&&a0<q+f+10&&a0+n.w+10>q)){b.hidden=true;continue}
   if(ui.some(r=>a0<r.right+4&&a0+n.w>r.left-4&&y+20>r.top&&y-20<r.bottom)){b.hidden=true;continue}
   if(y<(h<560?60:mobile()?80:107)){b.hidden=true;continue}
   used.push([a0,y,n.w]);b.hidden=false;b.classList.toggle('left',!!l);b.style.transform='translate3d('+x+'px,'+y+'px,0)'
  }
 }
 function resize(){
  if(!active)return;
  let w=innerWidth,h=innerHeight;
  const scale=Math.min(devicePixelRatio||1,mobile()?2:1.65,Math.sqrt(2621440/(w*h)));
  renderer.setPixelRatio(scale);renderer.setSize(w,h);camera.aspect=w/h;seatLens();
  camera.updateProjectionMatrix();renew()
 }
 const cancel=()=>{target=null;aimTween=null;focus='';cn.style.opacity=''};
 function move(x,z,dt){
  const a=camera.position,c=can(a.x,a.z,.17);
  if(Math.abs(x)+Math.abs(z)<.00003)return;
  if(!c){place('home',0);return}
  const steps=Math.max(1,Math.ceil(Math.hypot(x,z)/.08));let ox=a.x,oz=a.z;
  for(let i=0;i<steps;i++){
   if(can(a.x+x/steps,a.z))a.x+=x/steps;
   if(can(a.x,a.z+z/steps))a.z+=z/steps
  }
  let moved=Math.hypot(ox-a.x,oz-a.z);
  if(moved>.0008){
   focus='';eye=mix(eye,1.63,Math.min(1,6*dt));headingAt+=moved;lift=reduced?0:.017*Math.sin(headingAt*7.8);const fl=altitude(a.x,a.z);a.y=fl+eye+lift;
   if(ambientStep&&headingAt>lastStep+.79){lastStep=headingAt;ambientStep()}
   const to=portal?.(a.x,a.z,ox,oz);
   if(to!=null&&to!==chapter){pressed.clear();velX=velZ=0;target=null;pass(to)}
  }else if(target)target=null
 }
 function tick(now){
  frameReq=0;if(!active||!ready)return;
  let dt=Math.max(.001,Math.min(.095,(now-lastTime)*.001));lastTime=now;
  if(aimTween){
   const {start,ms,apply,then}=aimTween,t=limit((now-start)/ms,0,1);
   apply(t*t*(3-2*t));if(t===1){aimTween=null;then&&then()}dirty=true
  }
  if(tweens.length){
   const prev=tweens;tweens=[];
   for(const a of prev){let t=limit((now-a.start)/a.ms,0,1);a.cb(t*t*(3-2*t));if(t>=1){a.end&&a.end();fresh()}else tweens.push(a)}dirty=true
  }
  let x=joy.x+(pressed.has('KeyD')?1:0)-(pressed.has('KeyA')?1:0),
      z=joy.y+(pressed.has('KeyS')||pressed.has('ArrowDown')?1:0)-(pressed.has('KeyW')||pressed.has('ArrowUp')?1:0);
  if(pressed.has('ArrowLeft')||pressed.has('ArrowRight')){yaw+=(pressed.has('ArrowLeft')?1:-1)*dt*1.42;dirty=true}
  if(x||z||Math.abs(velX)+Math.abs(velZ)>.001){
   let speed=(pressed.has('ShiftLeft')?4.2:2.75)/Math.max(1,Math.hypot(x,z));let drag=1-Math.exp(-dt*14);
   velX=mix(velX,x*speed,drag);velZ=mix(velZ,z*speed,drag);move(dt*(velX*Math.cos(yaw)+velZ*Math.sin(yaw)),dt*(-velX*Math.sin(yaw)+velZ*Math.cos(yaw)),dt);dirty=true
  }else if(target?.length){
    let [x,z]=target[0],p=camera.position,dx=x-p.x,dz=z-p.z,dist=Math.hypot(dx,dz),k=Math.min(1,dt*3.1/(dist||1));
    if(dist<.07){target.shift();if(!target.length)target=null}
    else move(dx*k,dz*k,dt);
    dirty=true
  }
  if(dirty){
    const high=!(aimTween||tweens.length||pressed.size||joy.x||joy.y||target||(drag&&!drag.walk)||Math.abs(velX)+Math.abs(velZ)>.007);
    camera.rotation.set(pitch,yaw,0,'YXZ');camera.fov=limit(baseFov*zoom,32,99);camera.updateProjectionMatrix();camera.updateMatrixWorld();
    // Render both halves through the exact same lens. Only redraw on camera changes.
    if(states){
      pairing=true;
      try{
        updateSet(chapter,states[0],false);finish.use(chapter,states[0]);renderer.shadowMap.needsUpdate=true;
        lens.draw(scene,camera,high,chapter,states[0]);
        if(stageL.width!==cn.width||stageL.height!==cn.height){stageL.width=cn.width;stageL.height=cn.height}
        slide.drawImage(cn,0,0);stageL.hidden=false;
        updateSet(chapter,states[1],false);finish.use(chapter,states[1]);renderer.shadowMap.needsUpdate=true;
        lens.draw(scene,camera,high,chapter,states[1])
      }finally{pairing=false}
    }else{finish.use(chapter,variant);lens.draw(scene,camera,high,chapter,variant)}
    pinUpdate();dirty=false
  }
  if(aimTween||tweens.length||pressed.size||joy.x||joy.y||target||Math.abs(velX)+Math.abs(velZ)>.001)renew()
 }
 function clickGround(e){
   if(!active||!ready||aimTween||states||occupied)return;
   const a=camera.position;pointer.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2);
   ray.setFromCamera(pointer,camera);rayFloor.constant=-altitude(a.x,a.z);
   let p=ray.ray.intersectPlane(rayFloor,clockPos);
   if(!p||p.distanceTo(a)>28){note('点近处地面行走，按住画面可转身');return}
   const [l,n,r,s]=bounds;target=find(limit(p.x,l+.04,r-.04),limit(p.z,n+.04,s-.04));
   if(!target){note('这边有间隔，沿通道再走几步');return}
   renew()
 }
 const isUp=()=>active&&ready&&!document.body.classList.contains("seeking")&&!$('sheet').open&&!$('cut').classList.contains('fade');
 el.onpointerdown=e=>{
  if(!isUp()||e.button!==0)return;el.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,y:e.clientY,sy:yaw,sp:pitch,walk:true}
 };
 el.onpointermove=e=>{
  if(!drag||drag.id!==e.pointerId||!isUp())return;
  let dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)<4&&drag.walk)return;
  drag.walk=false;cancel();let sens=Math.max(.0025,2.6/Math.max(360,Math.min(innerWidth,innerHeight)));
  yaw=drag.sy+dx*sens*zoom;pitch=limit(drag.sp+dy*sens*zoom,-1.34,1.34);renew()
 };
 el.onpointerup=e=>{if(drag?.id!==e.pointerId)return;if(drag.walk)clickGround(e);drag=null;renew()};
 el.onpointercancel=el.onlostpointercapture=()=>{if(drag){drag=null;renew()}};
 el.addEventListener('wheel',e=>{if(!isUp())return;e.preventDefault();zoom=limit(zoom*Math.exp(e.deltaY*.001),.62,1.29);renew()},{passive:false});
 const stick=$('move'),nub=$('nub');let finger=-1;
 function thumb(e){
  let r=stick.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2,d=Math.max(Math.hypot(x,y),r.width*.32);
  joy.x=x/d;joy.y=y/d;nub.style.transform='translate('+joy.x*r.width*.29+'px,'+joy.y*r.height*.29+'px)';renew()
 }
 stick.onpointerdown=e=>{if(!isUp())return;finger=e.pointerId;stick.setPointerCapture(finger);cancel();thumb(e)};
 stick.onpointermove=e=>{if(e.pointerId===finger)thumb(e)};
 const liftStick=()=>{finger=-1;nub.style.transform='';joy.x=joy.y=0};
 stick.onpointerup=stick.onpointercancel=stick.onlostpointercapture=()=>{liftStick();renew()};
 const keys=['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','ShiftLeft'];
 window.addEventListener('keydown',e=>{
  if(!isUp()||occupied||e.metaKey||e.altKey||e.ctrlKey||!keys.includes(e.code))return;
  if(states&&!['ArrowLeft','ArrowRight'].includes(e.code))return;
  e.preventDefault();cancel();pressed.add(e.code);renew()
 });
 window.addEventListener('keyup',e=>{if(pressed.delete(e.code))renew()});
 const stop=()=>{pressed.clear();velX=velZ=0;target=drag=null;liftStick()};
 window.addEventListener('blur',stop);
 window.addEventListener('resize',resize);
 window.addEventListener('orientationchange',()=>{if(ready&&active&&focus)place(focus,0);resize()});
 function pause(){stop();active=false;if(frameReq)cancelAnimationFrame(frameReq);frameReq=0}
 function set(n,ver,key='home',keep=false){
   if(occupied)leaveSeat();if(states)compare(null);
   active=true;ready=false;stop();chapter=n;variant=ver;
   const id=['front','front','upper','upper','auditorium','auditorium','screen'][n];
   const rebuild=modelId!==id;
   aimTween=null;tweens=[];cn.style.opacity='';if(rebuild){clear();modelId=id;finish.begin(scene,id);window.CinemaSets[id](api());build()}
   updateSet?.(chapter,variant,false);
   if(rebuild||!keep||!can(camera.position.x,camera.position.z,.14))place(key,0);
   else camera.position.y=eye+altitude(camera.position.x,camera.position.z);
   ready=true;resize();fresh()
 }
 function switchTo(ver,moveKey=null){
   if(occupied)leaveSeat();const old=variant;variant=ver;stop();aimTween=null;cn.style.opacity='';tweens=[];updateSet?.(chapter,variant,!reduced,old);
   if(moveKey)place(moveKey,420);
   else if(!can(camera.position.x,camera.position.z,.14))place('home',0);
   else camera.position.y=eye+altitude(camera.position.x,camera.position.z);
   fresh()
 }
 function compare(pair){
  if(occupied)return false;
  stop();aimTween=null;cn.style.opacity='';states=pair;
  if(!pair){
    stageL.hidden=true;
    if(stageL.width>2)stageL.width=stageL.height=1;
    updateSet?.(chapter,variant,false);fresh();return true
  }
  if(!slide){states=null;return false}
  tweens=[];let ok=true;
  for(let mode of pair){updateSet(chapter,mode,false);ok=ok&&can(camera.position.x,camera.position.z,.175)}
  if(!ok)place('home',0);
  fresh();return true
 }
 // Record only the local 3D framebuffer. No camera, screen-capture or remote API.
 function capture(ratio=0){
   if(!ready||!active||!cn.width||!cn.height)return null;
   const w=cn.width,h=cn.height,shot=document.createElement('canvas');
   shot.width=w;shot.height=h;
   const ctx=shot.getContext('2d',{alpha:false});
   const cut=Math.round(w*ratio);
   if(states&&stageL.width===w)ctx.drawImage(stageL,0,0);
   if(states)updateSet(chapter,states[1],false);
   finish.use(chapter,states?.[1]||variant);
   lens.draw(scene,camera,true,chapter,states?.[1]||variant);
   const left=states?cut:0;
   ctx.drawImage(cn,left,0,w-left,h,left,0,w-left,h);
   return shot
 }
 return {set,place,drawPins,pause,stop,renew,project(pt){const q=new V(...pt).project(camera);return [(q.x+1)/2,(1-q.y)/2]},rowGrid,seated,leaveSeat,fresh,switchTo,compare,setPrint,capture,
  footstep(f){ambientStep=f},lock(v){pinLock=v;renew()},
  where(){let p=camera.position;return {n:chapter,x:p.x,z:p.z,y:p.y,yaw,variant,focus,modelId}},
  preview(){lens.draw(scene,camera,true,chapter,variant);return lens.calls()},
  health(){let a=camera.position;return {vis:ready,irr:finish.state(),stand:can(a.x,a.z,.14),seated:occupied?{...occupied}:null,coord:[a.x,a.y,a.z],groups:scene.children.length,calls:lens.calls(),faces:lens.faces()}}
 }
};

