'use strict';
window.CinemaSets=(()=>{
function kit(ctx){
 const {T,V,root:g,scene,pi,tau,limit,mix,random,white,metal,walnut,red,gold,add,geos,B,C,P,O,rod,group,light,setup,matter,bright,canvas,tex,mapped,art,crop,timber,grad,glass,flatfx,shadow,glow,letters,tile,exhibit,restrict,solid,portalSet,high,toggle,positions,animate,fresh,renew,defer,pass,note,chapter,mode,mobile,here}=ctx;
 const pine=timber(0x724b31),sand=timber(0xd2aa72),ruby=timber(0x72231f,'vertical'),dark=timber(0x513326),oak=timber(0x885c3f),panel=timber(0x204237,'vertical'),linen=timber(0xece0c7,'stucco'),beam=timber(0x503321),green=0x214c42,
 shine=bright(0xffefbc),copper=bright(0xfdbb66),steel=0x282322;
 function desk(t,x,y,z,w,d,top=oak,foot=steel){
  B(t,x,y-.046,z,w,.09,d,top);
  for(let i of [-1,1])for(let j of [-1,1])B(t,x+i*(w/2-.075),y/2-.04,z+j*(d/2-.07),.046,y-.08,.045,foot);
  shadow(t,x,z,w*1.6,d*1.7)
 }
 function chair(t,x,y,z,ry=0,col=red,wide=.54,soft=false){
  const co=soft?.095:.047;
  const v=(a,b)=>[x+a*Math.cos(ry)+b*Math.sin(ry),z-a*Math.sin(ry)+b*Math.cos(ry)];
  let [m,n]=v(0,.211);
  B(t,x,y+.439,z,wide,.086,.462,col,0,ry);
  B(t,m,y+.685,n,wide-.022,soft?.52:.365,co,col,-.105,ry);
  for(let j of [-1,1])for(let i of [-1,1]){
   let [x0,z0]=v(i*(wide/2-.054),j*.187),[x1,z1]=v(i*(wide/2-.044),j*.22);
   rod(t,[x0,y+(j>0?.67:.43),z0],[x1,y+.004,z1],soft?.044:.028,soft?dark:steel,.029,true)
  }
  shadow(t,x,z,wide*1.9,.88,y+.013,.42)
 }
 function trusses(t,y,x0,z0,w,d,rows,top=1.52,rot=0,coat=beam){
   const parts=group(t,x0,y,z0,rot),pitch=Math.atan(top/(w/2)),len=Math.hypot(w/2,top);
   for(let s of [-1,1]){
    B(parts,s*w*.25,top*.5+.29,0,len+.18,.16,d+.4,linen,0,0,-s*pitch);
    for(let j=0;j<7;j++)B(parts,s*w*j/14,top*(1-j/7)+.182,0,.09,.15,d+.27,coat)
   }
   for(let i=0;i<rows;i++){
    const z=-d/2+.15+i*(d-.3)/(rows-1);B(parts,0,0,z,w,.18,.16,coat);
    B(parts,0,top*.5,z,.147,top,.147,coat);
    for(let s of [-1,1]){
     rod(parts,[0,top+.09,z],[s*w*.51,.07,z],.16,coat);
     rod(parts,[s*.06,.02,z],[s*.26*w,top*.49,z],.117,oak);
     B(parts,s*.26*w,top*.24,z,.124,top*.5,.15,beam);
     B(parts,s*.26*w,0,z,.204,.22,.19,steel);
     B(parts,s*.41*w,-.088,z,.92,.036,.12,steel);B(parts,s*.41*w,-.117,z,.84,.02,.065,shine)
    }
   }
   return parts
 }
 function film(t,x,y,z,w,h,count=10,ry=0){
   let r=group(t,x,y,z,ry);B(r,0,0,0,w,h,.10,0x322723);
   for(let j=0;j<count;j++){
    let xx=-w*.5+w/count*(j+.5);
    art(r,['history','past','oldflat','picture','roof','past'][j%6],xx,0,.057,w/count*.91,h*.69,0,j%3?0xe4c091:0xee9a75);
    for(let i of [-1,1])for(let a of [-2,-1,0,1,2])B(r,xx+a*w/count*.18,i*h*.422,.057,w/count*.115,h*.078,.013,0xf6e7c9)
   }
 }
 function cans(t,x,z,w,h,ry=0,floor=0,full=true){
  const layer=group(t,x,floor,z,ry),cols=Math.max(2,Math.floor(w/.405)),rows=Math.max(2,Math.floor(h/.405)),boxw=w/cols,dy=h/rows;
  B(layer,0,h/2,0,w,h,.12,dark);B(layer,0,h/2,.065,w-.07,h-.06,.016,0xb49566);
  for(let j=0;j<=rows;j++){B(layer,0,j*dy,.14,w,.037,.28,oak);if(j>0)B(layer,0,j*dy-.028,.174,w-.04,.011,.012,copper)}
  for(let i=0;i<=cols;i++){
   const a=(i-cols/2)*boxw;B(layer,a,h/2,.134,.035,h,.27,dark);
   if(i===cols)break;
   for(let j=0;j<rows;j++){
     let yy=dy*(j+.481),xx=a+boxw*.5,r=boxw*(.745+.103*random());
     let col=[0x36322c,0x753b29,0x958166,0x261f1c,0x948d7d,0x44302a][Math.floor(random()*6)];
     C(layer,xx,yy,.171,r,.125,col,pi/2);
     C(layer,xx,yy,.237,r*.858,.012,j%3==1?0x655242:col,pi/2);
     if(full){C(layer,xx,yy,.247,r*.755,.012,col,pi/2);
       if(random()>.36)B(layer,xx,yy-.03,.255,r*.38,r*.14,.012,[0xefdfa4,0x9a2d20,0xebdecd][(j+i)%3],0,0,.44*random()-.22);
       else C(layer,xx,yy,.255,r*.20,.016,0x170e0b,pi/2)
     }
   }
  }
 }
 function arch(t,x,z,ry,w=1.6,h=2.81){
   const p=group(t,x,0,z,ry),a=w/2;
   for(let s of [-1,1]){
    B(p,s*(a+.10),h/2,0,.22,h,.21,panel);
    B(p,s*(a+.01),(h-a)*.5,.11,.044,h-a,.039,gold)
   }
   B(p,0,h+.26,0,w+.46,.58,.22,panel);
   for(let i=0;i<32;i++){
    let t=pi*i/32,u=pi*(i+1)/32,b=h-a+.01;
    let x1=Math.cos(t)*a,y1=b+Math.sin(t)*a,x2=Math.cos(u)*a,y2=b+Math.sin(u)*a;
    B(p,(x1+x2)*.5,(Math.min(y1,y2)+h)*.5-.017,0,x1-x2+.003,Math.max(.01,h-Math.min(y1,y2)),.185,panel);
    rod(p,[x1,y1,.106],[x2,y2,.106],.038,gold)
   }
   letters(p,'檢 票',0,h+.225,.119,.99,.326,'#dfbe80','#243b32',0,'serif',.84);
   for(let j of [-1,1])B(p,j*(a+.11),.20,.12,.26,.4,.042,pine)
 }
 function opening(t,x,z,width,height,ry=0,base=.84,sill=true){
  let v=group(t,x,base,z,ry),hh=height/2;
  B(v,0,hh,-.086,width+.18,height+.18,.18,pine);
  B(v,0,hh,.009,width,height,.025,bright(0xfff3db));
  for(let i of [-1,0,1])B(v,i*width/2,hh,.044,.047,height,.076,dark);
  for(let j of [-1,0,1])B(v,0,hh+height*.298*j,.045,width,.041,.072,dark);
  if(sill)B(v,0,-.045,.082,width+.30,.084,.26,dark)
 }
 function frames(t,x,y,z,w,ry=0,k=0){
  const a=group(t,x,y,z,ry),end=w*.5;
  for(let i of [-1,1]){B(a,end*i,.925,0,.034,1.85,.045,ruby);B(a,end*i,.03,0,.095,.051,.51,metal)}
  for(let yy of [.58,1.77,1.835])B(a,0,yy,0,w,.042,.039,ruby);
  const image=['past','picture','history'][k%3];exhibit(a,image,0,1.26,.005,w-.132,.75,0,0xb49463);
  B(a,0,.78,.161,w,.106,.39,oak,.205);
  B(a,0,.85,.17,w-.075,.012,.32,0xe0c79c,.205);
  for(let j of [-1,0,1])B(a,j*w*.283,.857,.18,w*.23,.018,.234,j===0?0xd9cbab:0xa78465,.205);
  B(a,0,1.865,.059,.62,.047,.153,ruby);B(a,0,1.84,.10,.56,.018,.08,shine);
  for(let i of [-1,1])B(a,i*w*.37,.046,-.135,w*.224,.04,.42,metal);
  let side=group(a,w/2,0,0,-.78);
  for(let yy of [.14,.63,1.84])B(side,.306,yy,0,.613,.04,.03,ruby);
  B(side,.617,.93,0,.036,1.85,.04,ruby);
  for(let i=1;i<11;i++)B(side,i*.057,1.008,0,.005,1.675,.005,gold);
  for(let i=0;i<20;i++)B(side,.308,.19+.081*i,0,.617,.004,.004,gold);
  exhibit(side,'oldflat',.306,1.4,.01,.419,.31,0,metal);
  exhibit(side,'roof',.306,.91,.01,.392,.286,0,metal);
  shadow(a,.2,0,2.6,.93);return a
 }
 return {pine,sand,ruby,dark,oak,panel,linen,beam,green,shine,copper,steel,desk,chair,trusses,film,cans,arch,opening,frames}
}

function front(ctx){
 const {T,V,root:g,scene,pi,tau,limit,mix,random,white,metal,walnut,red,gold,add,geos,B,C,P,O,rod,group,light,setup,matter,bright,canvas,tex,mapped,art,crop,timber,grad,glass,flatfx,shadow,glow,letters,tile,exhibit,restrict,solid,portalSet,high,toggle,positions,animate,fresh,renew,defer,pass,note,chapter,mode,mobile,here}=ctx;
 const {pine,sand,ruby,dark,oak,panel,linen,beam,green,shine,copper,steel,desk,chair,trusses,film,cans,arch,opening}=kit(ctx);
 const now=group(g),future=group(g),daily=group(future),meet=group(future),street=group(g),foyer=group(g),store=group(future),focusables=[];
 const [base,sun]=setup(0xe7edff,0xb1a08e,1.73,0xffd3a2,1.15,[-6,11,9],[0,0,-1],17,true);
 scene.fog=new T.FogExp2(0x5a5760,.014);
 const skin=timber(0xc2b7a1,'stucco',4,3),plinth=timber(0xc7b8a3,'tile',4,1);
 // City horizon and the shallow threshold, seen from both street directions.
 const skyTex=grad('dusk',[[0,'#222b4b'],[.35,'#6576a1'],[.53,'#b2a8a5'],[.65,'#78695b'],[1,'#171d26']],'linear');
 const dome=new T.Mesh(new T.SphereGeometry(80,28,18),mapped(skyTex,0xffffff,true,{side:T.BackSide,fog:false}));scene.add(dome);
 tile(street,0,4.1,49,5.2,0x908b82,-.30,1.26);
 B(street,0,-.53,13.5,56,.28,14,timber(0x484546,'stucco',7,4));
 for(let i=-20;i<=20;i+=4){B(street,i,-.385,10.49,2.11,.007,.109,0xb4a886);B(street,i,-.385,10.69,3.9,.007,.067,0xc3a169)}
 for(let i of [-1,1]){
   B(street,i*9.85,5,-5.3,1.55,10.7,13.5,skin);
   B(street,i*14.1,3.25,-3.77,8,7.2,10.25,0x847e75);
   for(let j=-4;j<5;j++)B(street,i*14+j*.8,1.41,1.44,.65,3.4,.23,j%2?pine:0x54493e);
   for(let j=-3;j<4;j+=2)B(street,i*14+j*.98,4.83,1.44,1.16,1.68,.23,0x343237);
   B(street,i*15.7,7.2,-4,13,.68,12,0x333432);
   let x=i*9.24;
   C(street,x,2.1,5.61,.095,4.86,steel);C(street,x,4.64,5.61,.34,.51,shine);C(street,x,4.97,5.61,.46,.11,steel);
   glow(street,x,4.65,5.62,2.75,0xffaf4e,.55);
   for(let j=0;j<4;j++){
    let a=group(street,i*(12.3+j*4.1),-.35,4.96+(j%2)*10.26);
    C(a,0,2.5,0,.34,5,0x443c35);
    for(let t=0;t<20;t++)O(a,random()*5-2.5,5+random()*2.8,random()*4-2,1.6,1.25,1.31,[0x41473a,0x536148,0x303c30][t%3])
   }
 }
 const other=group(street,0,0,4.70);for(let j=-5;j<=5;j++){
  let x=j*5.185,height=random()*5+4.4;
  B(other,x,height*.5-.5,18,5.2,height,5,0x807b6f);
  B(other,x,height-.39,18,5.4,.41,5.35,0x3c4144);
  for(let k=-1;k<=1;k++){
   B(other,x+k*1.53,1.3,15.48,1.4,3.23,.15,dark);B(other,x+k*1.53,1.38,15.385,1.265,2.68,.015,random()>.41?bright(0xeeac65):0x373034);
   for(let y=4.13;y<height-1.3;y+=2.3){
    B(other,x+k*1.47,y,15.45,1,1.37,.21,0x392d26);
    B(other,x+k*1.47,y,15.336,.85,1.22,.04,random()>.64?bright(0xffbb69):0x353239)
   }
  }
  B(other,x,3.19,15.02,5.2,.19,1.1,0x48413b)
 }
 for(let j=0;j<3;j++)B(g,0,-.26+j*.102,1.11,16.96-j*.36,.105,3.41-j*.66,plinth);
 flatfx(g,0,.005,1.56,18,3.69,0xffc478,.20,true);
 // Upper masonry and the roof sign are texture samples from the aligned proposal.
 B(g,0,7.02,-.21,18.25,6.15,.39,skin);
 const upperImage=crop('front','wall',[.065,.192,.9,.409],3.216);
 art(g,upperImage,0,6.99,.011,18.17,5.89);
 for(let a of [-1,1])B(g,a*9.11,5,0,.23,10,.25,skin);
 B(g,0,10.087,-.07,18.4,.23,.34,0x958a79);
 B(g,0,10.238,-.07,18.54,.113,.412,0xb6afa1);
 const sign=crop('front','sign',[.337,.009,.361,.154],3.319,'transparent',(q,im,w,h,stage)=>{
  if(stage!=='after')return;
  const img=q.getImageData(0,0,w,h),d=img.data;
  for(let i=0;i<d.length;i+=4){if(d[i+2]>d[i]+15&&d[i+1]>d[i]+7&&d[i]>66)d[i+3]=0}
  q.putImageData(img,0,0)
 },true);
 P(g,0,11.15,0,7.18,1.93,mapped(sign,0xffffff,true,{transparent:true,alphaTest:.5}));
 for(let x of [-3.34,3.34]){C(g,x,10.47,.01,.05,.36,steel);C(g,x,10.7,.014,.13,.19,shine);glow(g,x,10.67,.05,1.08)}
 // Shallow projection, original two round pillars and three independent door bays.
 B(g,0,3.966,1,17.87,.205,2.63,0x877b73);
 B(g,0,4.089,1.04,18.08,.083,2.68,0xbab09c);
 B(g,0,3.865,1.04,18.02,.055,2.64,0xa69c8d);
 for(let i=-40;i<=40;i++){
  let x=i*.221;C(g,x,4.175,2.23,.101,.106,0xdcd2c5);
  if(i%2===0)C(future,x,4.217,2.24,.062,.059,shine)
 }
 B(future,0,3.801,1.059,17.38,.075,2.39,ruby);
 for(let j=0;j<32;j++)B(future,0,3.749,-.01+j*.07,17.25,.039,.031,0x602321);
 for(let s of [-1,1]){
  B(future,s*8.54,3.714,1.054,.043,.032,2.15,shine);
  for(let k=0;k<4;k++){let a=s*(1.17+2.21*k);
   C(future,a,3.716,1.28,.15,.036,copper);C(future,a,3.689,1.28,.1,.029,shine);
   glow(future,a,3.652,1.28,.77,0xffc574,.455)
  }
  B(g,s*6.018,1.95,-.155,6.16,3.9,.32,skin);
  let x=s*3.315;
  C(g,x,1.98,.72,.828,3.64,ruby);C(g,x,.332,.72,.96,.664,plinth);
  for(let yy of [.675,3.679])C(g,x,yy,.72,.861,.037,gold);
  shadow(g,x,.84,1.77,1.41);
  B(g,s*2.88,1.804,.018,.192,3.6,.29,pine)
 }
 B(future,0,3.714,2.144,17.16,.037,.045,shine);
 for(let j=-1;j<=1;j++){
  let x=j*1.814;
  B(g,x,3.31,.026,1.815,.504,.117,dark);B(g,x,3.305,.099,1.677,.355,.036,bright(0xbc8e60));
  B(g,x,3.295,.119,.047,.444,.046,pine);
  for(let i of [-1,1]){B(g,x+i*.883,1.533,.063,.104,3.063,.182,pine);
   let a=group(g,x+i*.799,0,.074,i*1.555);
   B(a,-i*.395,1.474,0,.737,2.94,.031,glass(.057));
   for(let t of [0,.803])B(a,-i*t,1.489,0,.072,2.98,.13,dark);
   for(let y of [.134,.901,2.785])B(a,-i*.403,y,0,.807,.108,.13,pine);
   C(a,-i*.708,1.326,.134,.032,.62,gold)
  }
  flatfx(g,x,.016,1.128,3.43,2.6,0xffbf73,.233,true)
 }


 // Six independent folded showcases and two integrated seats. No public display has to enter the hotel.
 const posters=[
   crop('bench','woman',[.082,.228,.149,.295],.701),
   crop('bench','canal',[.248,.273,.118,.329],.651),
   crop('bench','man',[.393,.305,.099,.311],.606)];
 for(let s of [-1,1]){
  const cx=6.074*s;
  const a=[.137,0,-.137];
  for(let j=-1;j<=1;j++){
    const x=cx+1.43*j,ang=a[1+j],v=group(future,x,0,.274-Math.abs(j)*.10,ang);
    B(v,0,1.91,0,1.47,3.413,.205,ruby);
    B(v,0,1.954,.115,1.399,2.852,.069,0xbd9351);
    let k=s<0?j+1: j===-1?3:j;
    art(v,k===3?'roof':posters[k],0,1.994,.153,1.303,2.668,0,0xffe8bf);
    for(let u of [-1,1]){B(v,u*.682,1.94,.221,.055,2.971,.179,oak);B(v,u*.683,1.94,.315,.015,2.901,.012,gold)}
    B(v,0,.602,.2,1.37,.033,.12,copper);B(v,0,3.414,.211,1.34,.033,.064,shine);
    B(v,0,.198,.372,1.46,.38,.758,ruby);
    B(v,0,.394,.511,1.46,.072,.63,sand);
    B(v,0,.321,.778,1.43,.029,.019,copper);
    shadow(v,0,.758,2.54,.6);
    flatfx(v,0,.014,1.05,2.43,2.05,0xffad58,.17,true)
  }
  for(let j of [-1,1]){B(future,cx+j*2.17,1.853,.188,.155,3.661,.42,ruby);B(future,cx+j*2.17,1.934,.404,.02,3.44,.018,gold)}
  for(let j=0;j<2;j++)exhibit(now,['past','picture','oldflat','history'][j+(s>0?2:0)],cx+(j-.5)*1.86,1.924,.092,1.74,1.46,0,0x61544a);
  light(future,cx,2.82,1.33,0xffbd79,3.84,5.3,1.74)
 }
 // Lobby envelope, high rectangular light well, film-strip balustrade, and ticket office.
 tile(foyer,0,-6.13,18.33,12.28,0xc9bfac,0,1.28);
 for(let i of [-1,1]){
   let x=i*9.067;
   B(foyer,x,3.351,-6.28,.253,6.72,12.58,linen);
   B(foyer,x-i*.18,.648,-6.25,.112,1.296,12.52,panel);
   B(foyer,x-i*.22,1.306,-6.25,.148,.064,12.49,dark);
   for(let j=0;j<5;j++)opening(foyer,x-i*.23,-1.62-j*2.19,1.453,2.12,-i*pi/2,.96);
   B(foyer,i*5.98,4.233,-6.15,6.48,.29,12.37,linen);
   B(foyer,i*2.861,4.327,-3.74,.185,.851,3.662,green);
   film(foyer,i*2.757,4.689,-3.74,3.608,.95,4,-i*pi/2);
   for(let a of [-.66,.66])B(foyer,i*5.92+a,4.047,-5.95,.079,.12,11.5,shine);
   flatfx(foyer,i*7.589,.013,-3.81,3.59,7.45,0xffecd8,.21,true)
 }
 for(let i of [-1,1]){
  B(foyer,0,4.319,-3.74+i*1.817,5.61,.878,.19,green);
  film(foyer,0,4.687,-3.74+i*1.746,5.69,.96,6,i>0?pi:0)
 }
 B(foyer,0,4.234,-1.061,5.71,.292,2.032,linen);
 B(foyer,0,4.234,-8.977,5.71,.292,6.939,linen);
 B(foyer,0,6.19,-.194,18.15,4.209,.19,linen);B(foyer,0,5.36,-8.343,18.17,3.65,.22,linen);
 B(foyer,0,6.975,-6.44,16.18,.134,12.38,0xad9580);
 trusses(foyer,5.8,0,-4.45,8.35,15.53,6,.844,pi/2);
 for(let x of [-6.2,-3.4,0,3.4,6.2])for(let z of [-.934,-5.97,-9.45]){
   C(foyer,x,4.021,z,.184,.076,metal);C(foyer,x,3.964,z,.151,.038,shine)
 }
 for(let s of [-1,1]){
   const x=s*3.747;
   if(s<0){B(foyer,x,.511,-3.045,.221,1.02,1.925,panel);B(foyer,x,1.04,-3.045,.288,.047,1.951,pine);continue}
   B(foyer,x,1.97,-3.04,.233,3.94,1.93,linen);B(foyer,x,.784,-3.04,.261,1.565,1.945,panel);
   for(let j of [1,-1])exhibit(foyer,j*s<0?'history':'picture',x+j*.145,1.942,-3.037,1.631,1.18,j*pi/2,dark)
 }
 // West ticket bay faces approaching visitors. New pieces stay clear of the old joinery.
 B(foyer,-7.216,2.054,-3.993,3.486,4.088,.275,linen);
 B(foyer,-7.176,1.816,-3.787,2.773,3.593,.155,panel);
 B(foyer,-7.176,1.579,-3.667,2.494,2.125,.171,pine);
 B(foyer,-7.176,1.853,-3.561,2.308,1.287,.049,0x2a241e);
 for(let j=-4;j<=4;j++)B(foyer,-7.176+j*.29,1.842,-3.517,.032,1.309,.063,oak);
 for(let y of [1.22,1.809,2.452])B(foyer,-7.176,y,-3.514,2.377,.041,.069,oak);
 for(let i of [-.62,.62]){B(foyer,-7.176+i,1.232,-3.494,.38,.375,.082,0x151312);C(foyer,-7.176+i,1.401,-3.453,.379,.06,0x151312,pi/2)}
 letters(foyer,'售 票 处',-7.176,3.009,-3.652,2.388,.621,'#79201d','#f8edcf',0,'serif',.784);
 B(foyer,-7.174,.997,-3.414,2.8,.104,.963,oak);B(foyer,-7.175,.501,-3.543,2.524,.988,.491,pine);
 for(let j=0;j<9;j++){
  B(future,-8.264+j*.276,.482,-3.249,.244,.79,.106,oak);
  B(future,-8.264+j*.276,.72,-3.187,.128,.044,.056,gold)
 }
 B(foyer,-7.17,2.076,-6.21,3.49,4.195,.18,linen);
 B(foyer,-4.88,.45,-5.714,1.38,.87,.475,dark);
 for(let i=0;i<12;i++)B(foyer,-5.39+i*.091,.994,-5.712,.073,.26+.15*random(),.32,[0x73453a,0xb08b62,0x46423a][i%3]);
 B(foyer,0,2.008,-12.293,18.408,4.33,.334,linen);B(foyer,0,.66,-12.086,18.15,1.32,.18,panel);
 B(foyer,-6.98,2.02,-7.606,4.542,4.155,.204,linen);
 B(foyer,-4.719,2.066,-10.025,.197,4.112,4.905,panel);
 // Original pair of ticket gates and large open passage toward the stairs.
 for(let i of [-1,1]){
  let x=i*3.49;C(foyer,x,2.037,-7.429,.565,4.08,ruby);C(foyer,x,3.774,-7.429,.681,.347,linen);
  arch(foyer,i*2.048,-7.375,0,1.738,2.781);B(foyer,i*2.05,3.714,-7.375,2.31,.726,.369,linen)
 }
 B(foyer,0,3.953,-7.441,8.47,.311,.686,linen);
 cans(foyer,-1.533,-11.867,5.899,3.523,0,.029);
 B(foyer,1.623,1.76,-11.78,.205,3.55,.542,oak);
 opening(foyer,3.73,-12.008,2.867,2.224,0,.924);
 // East stair is approached from the rear passage.
 B(foyer,7.932,2.15,-9.564,2.096,4.3,5.34,linen);
 for(let j=0;j<15;j++){
   let y=.168*(j+1),z=-8.73+j*.291;
   B(foyer,5.537,y/2,z,2.362,y,.296,dark);
   B(foyer,5.537,y+.019,z,2.395,.038,.309,0xa9805f);
   B(foyer,4.372,.557+y,z,.074,1.13,.067,green)
 }
 rod(foyer,[4.371,1.312,-8.84],[4.371,3.661,-4.521],.103,oak);
 B(foyer,5.544,.918,-3.822,2.385,1.835,.945,linen);
 B(foyer,5.45,2.475,-3.426,2.36,.17,2.144,pine);B(foyer,5.4,2.891,-3.28,2.463,2.305,.15,panel);
 for(let j=0;j<2;j++)exhibit(foyer,j?"picture":"oldflat",6.681,1.688,-11.131+1.51*j,1.08,.969,-pi/2,dark);B(foyer,6.762,2.086,-7.554,.163,4.16,5.21,linen);
 // Public wayfinding is built into the floor. Clear width is a design target.
 for(let j of [-1,1]){
  for(let [x,z,a,b] of [[.161,-.188,.161,-4.607],[.161,-4.607,1.98,-6.629],[1.98,-6.629,1.98,-9.83],[1.98,-9.83,4.904,-9.83]]){
    rod(future,[x+j*.049,.008,z+j*.035],[a+j*.049,.008,b+j*.035],.018,j<0?gold:red,.012)
  }
 }
 function table(t,x,z,open){
  desk(t,x,.76,z,1.8,.75,oak,ruby);
  for(let j of [-1,1]){
    B(t,x,.183,z+j*.261,1.7,.043,.043,ruby);
    for(let k of [-1,1])C(t,x+k*.83,.055,z+j*.265,.098,.041,steel,pi/2)
  }
  if(!open){
   B(t,x,.814,z,1.7,.055,.678,0xe4d3ba,.115);
   for(let i=-2;i<=2;i++){
    art(t,['archive','history','past','picture','oldflat'][i+2],x+i*.307,.865,z-.03,.265,.31,0,0xfde3b8,-pi/2+.124);
    B(t,x+i*.307,.861,z+.201,.159,.027,.068,0xf5e7cc)
   }
   B(t,x,.927,z,1.788,.267,.723,glass(.124,0xdaf7ff));
   for(let j of [-1,1]){
    B(t,x,1.061,z+j*.36,1.782,.015,.013,gold);
    for(let i of [-1,1])B(t,x+.888*i,.914,z+j*.36,.015,.291,.015,gold)
   }
  }
 }
 for(let j of [0,1]){
  let z=-2.025-j*3.278;
  table(daily,-2.221,z,false);table(meet,-2.185,-3.852+.76*j,true);
  solid(-2.221,z,1.814,.752,()=>daily.visible&&future.visible);
  for(let k of [-1,0,1]){
    art(meet,['past','history','picture'][k+1],-2.21+k*.466,.777,-3.82+.73*j,.343,.254,0,0xf3deb7,-pi/2);
    chair(meet,-2.185+k*.628,0,j===0?-4.69:-2.191,j===0?pi:0,dark,.45)
  }
 }

 // The protagonist rests a creased half-ticket on the glass, never in the historical display.
 const paper=canvas('story-ticket',800,476,(q,w,h)=>{
   let c=q.createLinearGradient(0,0,w,0);for(let [j,t] of [[0,'#e8ca91'],[.445,'#f4dfb9'],[.48,'#dbbd8a'],[.50,'#fbebc7'],[.88,'#edd5aa'],[1,'#c7a26e']])c.addColorStop(j,t);
   q.fillStyle=c;q.beginPath();q.moveTo(0,0);
   for(let j=0;j<42;j++)q.lineTo(w-3-random()*(j%2?21:43),j*h/41);
   q.lineTo(0,h);q.fill();
   q.fillStyle=q.strokeStyle='#8c3b27';q.lineWidth=5;
   q.strokeRect(38,35,w-88,h-70);q.lineWidth=2;q.strokeRect(28,25,w-68,h-50);
   q.textAlign='center';let write=(s,y,h)=>{q.font='900 '+h+'px "Songti SC",SimSun,serif';q.fillText(s,391,y)};
   write('★  广 陵 路  ★',103,41);write('蘇北電影院',217,106);q.fillRect(95,249,603,3);write('池　座　　　　  ',319,57);q.globalAlpha=.33;write('　　　　 排　　座',318,49);q.globalAlpha=1;
   q.fillRect(95,351,603,3);q.font='bold 29px Arial';q.fillText('S U B E I    C I N E M A',405,407)
 });
 const stub=group(daily,-1.982,1.069,-1.965,.168);
 P(stub,0,0,0,.183,.109,mapped(paper,0xfff8ef,true,{alphaTest:.4}),0,-pi/2);
 P(stub,.002,-.002,.004,.186,.109,mapped(paper,0x302016,true,{alphaTest:.4}),0,-pi/2);
 solid(-2.19,-3.439,1.96,3.303,()=>meet.visible&&future.visible);
 // A freestanding display visible in published ground plan.
 B(now,0,.552,-4.01,1.674,1.093,1.607,0xe1d6bb);B(now,0,1.22,-4.01,1.674,.259,1.607,glass(.255));
 art(now,'past',0,1.112,-4.004,1.09,1.02,0,0xeec798,-pi/2);
 solid(0,-4.011,1.706,1.633,()=>now.visible);
 // 3.60 m by 2.40 m. Wall cabinet, one staffed counter, optional queue inside the zone.
 const dx=-4.229,dz=-11.385;
 B(store,dx+1.2,.09,dz+.255,2.4,.18,.44,dark);
 B(store,dx+1.2,.565,dz+.199,2.40,1.13,.4,oak);
 for(let j=0;j<3;j++){
  B(store,dx+1.2,j*.302+.349,dz+.401,2.319,.291,.045,0x5a3e29);
  for(let k=0;k<11;k++)B(store,dx+.171+k*.206,.329+j*.303,dz+.434,.177,.206+random()*.051,.047,[0xf1deb6,0xc5a775,0x8f8161,0xe4d8bd][(j+k)%4]);
  B(store,dx+1.2,j*.302+.194,dz+.451,2.374,.044,.149,sand)
 }
 B(store,dx+3,.47,dz+1.025,1.20,.94,.55,oak);B(store,dx+3,.961,dz+1.025,1.246,.056,.59,sand);
 letters(store,'文 创',dx+3,.704,dz+1.307,.49,.21,'#ffeccc','#56301c');
 B(store,dx+3.172,1.174,dz+1.033,.268,.201,.044,0x312d25,-.122);
 shadow(store,dx+1.92,dz+1.27,5.27,1.55);
 solid(dx+1.20,dz+.20,2.4,.43,()=>store.visible&&future.visible);
 solid(dx+3,dz+.65,1.21,1.3,()=>store.visible&&future.visible);
 for(let i of [-1,1]){
  solid(i*5.955,0,6.34,.37);solid(i*3.29,.715,.884,.871);solid(i*6.085,.49,4.439,.75,()=>future.visible);
  solid(i*3.745,-3.04,.28,1.93);solid(i*3.488,-7.42,.62,.62);
  for(let j of [-1,1])solid(i*2.048+j*.972,-7.4,.22,.291)
 }
 for(let x of [-2.704,-.902,.902,2.704])solid(x,.404,.152,.996);
 solid(-7.074,-5.422,3.97,3.924);solid(-7.13,-3.435,2.822,1.046);
 solid(-4.84,-5.765,1.702,.72);solid(-6.888,-9.746,4.663,4.53);
 solid(-1.593,-11.916,6.346,.81);
 solid(7.98,-9.374,2.092,5.632);solid(5.524,-6.06,2.491,5.667);
 for(let s of [-1,1]){const a=group(street,s*9.276,0,-2.42,-s*pi/2);B(a,0,4.98,0,9,10.6,.163,0x706859);opening(a,2.697*s,0,1.844,1.373,0,5.14);B(a,0,1.86,.132,8.055,1.126,.129,0x53504a)}
 restrict(-8.46,-11.38,8.46,17.1);
 high((x,z)=>z>6.52?-.39:z>2.802?-.302:z>2.526?-.205:z>2.196?-.101:0);
 portalSet((x,z)=>{if(chapter()===0&&z<-.57)return 1;if(chapter()===1&&z>1.25)return 0;if(chapter()===1&&x>4.397&&x<6.628&&z> -9.411&&z< -8.89)return 2});
 for(let [x,z,w,d] of [[-1.2,-11.362,8.9,1.13],[-7,-3.106,4.147,1.261],[-3.72,-3.029,1.45,3.762],[3.72,-3.029,1.45,3.762],[-5.146,-5.517,2.59,1.313],[5.74,-8.741,3.563,1.133]])shadow(foyer,x,z,w,d,.008,.43);
 for(let j of [-3.5,3.5,-2.998,2.998,-1.062,1.062])shadow(foyer,j,-7.388,.92,.81,.011,.46);
 flatfx(foyer,0,.012,-2.229,8.226,8.926,0xffd99b,.16,true);
 const ceilingLight=light(g,0,3.4,-2.83,0xffdfad,24,14,1.59);
 light(g,-3.143,3.3,-9.574,0xffdcac,12,10,1.64);light(g,4.388,3.41,-8.48,0xcbdff4,13,11,1.69);
 light(g,-5.464,3.4,-2.121,0xffe1ad,9,9,1.68);
 let status='design';
 toggle((ch,motion,go)=>{
   const prop=motion!=='now';now.visible=!prop;future.visible=prop;daily.visible=motion!=='join';meet.visible=!daily.visible;store.visible=motion!=='clear';
   status=motion;ceilingLight.intensity=prop?23:16;base.intensity=ch===0?1.49:2.14;sun.intensity=ch===0?1.04:1.37;
   fresh()
 });
 positions((n,m,compact)=>n===0?{
  home:compact?[0,1.48,16.79,0,5.85,0,95]:[.03,1.42,16.27,0,4.427,0,56],
  bench:[-8.058,1.394,2.699,-4.598,1.764,.499,compact?84:67],door:[-.606,1.581,5.496,0,1.718,-4.437,compact?80:62],
  sign:[.002,1.57,9.58,0,7.782,0,compact?88:58],
  threshold:[-.15,1.63,1.805,0,1.626,-6.288,compact?86:72]
 }:{
  home:compact?[1.743,1.565,-.385,-3.854,1.816,-5.399,94]:[2.005,1.593,-.948,-2.086,2.492,-6.235,74],
  prop:[-1.92,1.524,-1.307,-1.991,1.012,-1.935,compact?50:34],
  table:[-.237,1.645,-1.647,-2.39,1.252,-2.895,compact?80:64],
  ticket:[-5.006,1.604,-1.486,-7.007,1.81,-3.733,compact?82:64],
  gates:[m==='now'?-1.454:-.611,1.61,-4.342,.277,1.826,-10.863,compact?85:70],
  shop:[.106,1.637,-7.991,-1.082,1.404,-11.43,compact?91:73],
  stair:[.568,1.685,-10.096,5.64,1.621,-8.336,compact?86:72],
  exit:[-.26,1.572,-5.6,0,1.55,.431,64]
 })
}


function upper(ctx){
 const {T,V,root:g,scene,pi,tau,limit,mix,random,white,metal,walnut,red,gold,add,geos,B,C,P,O,rod,group,light,setup,matter,bright,canvas,tex,mapped,art,crop,timber,grad,glass,flatfx,shadow,glow,letters,tile,exhibit,restrict,solid,portalSet,high,toggle,positions,animate,fresh,renew,defer,pass,note,chapter,mode,mobile,here}=ctx;
 const {pine,sand,ruby,dark,oak,panel,linen,beam,green,shine,copper,steel,desk,chair,trusses,film,cans,arch,opening,frames}=kit(ctx);
 const now=group(g),future=group(g),gallery=group(g),base=group(g),wings=group(future),inset=group(future),stairs=group(g);
 const [ambient,sun]=setup(0xfff5df,0xb9a292,2.08,0xffe8b7,1.75,[-1,3.93,4.43],[0,0,-6.41],12,true);
 scene.background=new T.Color(0xffebcf);scene.fog=new T.FogExp2(0xb7aa95,.013);
 // South windows, continuous stair landing and the open well. No floor through the void.
 tile(base,0,-.964,16.4,1.93,0xa79c8a);
 tile(base,0,-11.92,16.4,12.96,0xa69a8b);
 for(let j of [-1,1])tile(base,j*5.512,-3.686,5.37,3.56,0xab9f8d);
 B(base,0,2.19,.16,16.65,4.51,.205,linen);
 for(let i of [-1,1]){
  B(base,8.279*i,2.54,-9.21,.209,5.326,18.734,linen);
  B(base,8.139*i,.531,-9.2,.117,1.062,18.392,panel);
  B(base,8.066*i,1.105,-9.2,.115,.088,18.392,dark)
 }
 for(let j=-3;j<=3;j++){
  let x=j*2.257;
  opening(base,x,.018,1.111,2.171,pi,.966);
  flatfx(base,x+.18,.013,-1.394,2.387,4.213,0xffcd78,.27,true,.11);
  const wash=grad('sunwash',[[0,'#fffaf1db'],[1,'#fff8df24']],'linear');
  let m=mapped(wash,0xffca71,true,{transparent:true,opacity:.18,blending:T.AdditiveBlending,depthWrite:false});
  for(let k=0;k<2;k++)P(base,x+.25+(k-.5)*.595,.010,-1.33,.509,2.56,m,0,-pi/2,.095)
 }
 trusses(base,3.7,0,-3.755,7.574,16.4,7,1.09,pi/2);
 for(let x=-8.191;x<=8.25;x+=.301)B(base,x,4.068,-7.612,.327,1.288,.165,linen);
 B(base,0,3.459,-7.646,16.43,.42,.234,linen);
 B(base,0,3.359,-3.824,16.37,.067,.055,steel);
 for(let i=-4;i<=4;i++){C(base,1.766*i,3.223,-3.82,.118,.204,metal);C(base,1.766*i,3.107,-3.82,.093,.028,shine)}
 // Visible lower foyer, including the filmstrip and ticket gate below.
 tile(base,0,-4.6,16.396,12.3,0xb6ac96,-4.195,1.12);
 for(let i of [-1,1]){
   B(base,i*7.99,-2.175,-3.71,.23,4.26,11.92,linen);B(base,0,-2.132,-3.71+6.56*i,16.4,4.14,.34,linen);

   const low=group(base,i*2.012,-4.226,-7.316);
   arch(low,0,0,0,1.72,2.784);
   B(base,i*2.823,.4,-3.69,.172,.8,3.501,panel);
   B(base,i*2.823,.841,-3.69,.209,.079,3.501,0xaa9c8a);
   B(base,i*2.823,.98,-3.69,.089,.081,3.514,dark);
   film(base,i*2.821,-.579,-3.69,3.485,.94,4,-i*pi/2);
   B(base,0,.40,-3.69+i*1.747,5.811,.8,.176,panel);
   B(base,0,.84,-3.69+i*1.747,5.858,.092,.213,0xab9c8a);
   B(base,0,.981,-3.69+i*1.747,5.763,.076,.092,dark);
   film(base,0,-.579,-3.69+i*1.753,5.642,.94,7,i===1?pi:0);
   for(let j=-3;j<=3;j++)C(base,.863*j,.925,-3.69+i*1.762,.039,.176,gold);
   for(let j=-1;j<=1;j++)C(base,i*2.821,.925,-3.69+1.36*j,.039,.176,gold);
   for(let j of [-1,1]){
    C(base,i*2.821,.84,-3.69+1.753*j,.211,.091,0xb2a38e);C(base,i*2.821,.981,-3.69+1.753*j,.107,.082,dark);
    C(base,i*2.82,.925,-3.69+1.748*j,.044,.145,gold)
   }
 }
 const lowDesk=group(base,-2.16,-4.179,-3.51);light(base,-.984,-1.116,-5.172,0xffebcf,13.44,9.3,1.54);cans(base,-.53,-9.015,5.423,3.218,0,-4.18,false);
 for(let z of [-1.521,1.376]){
  desk(lowDesk,0,.774,z,1.81,.736,oak,ruby);art(lowDesk,'past',0,.778,z,.856,.624,0,0xf2eacb,-pi/2)
 }
 solid(0,-3.69,5.873,3.777);
 // The case under the windows includes a recessed seat. The aisle remains outside the furniture envelope.
 for(let i=-3;i<=3;i++){
  let x=i*1.891;
  B(now,x,.461,-.266,1.75,.913,.53,dark);
  if(i===-1){
   B(future,x,.207,-.308,1.83,.415,.621,oak);B(future,x,.439,-.337,1.87,.066,.647,sand);
   B(future,x,.663,-.117,1.794,.448,.118,0x6f4336);
   shadow(future,x,-.613,2.245,.76);
   continue
  }
  B(future,x,.391,-.346,1.894,.743,.662,pine);
  for(let j=0;j<3;j++){
   B(future,x+(j-1)*.627,.363,-.677,.594,.597,.035,oak);
   B(future,x+(j-1)*.627,.659,-.707,.088,.021,.044,gold)
  }
  B(future,x,.85,-.358,1.873,.036,.654,0xc6a679,-.345);
  for(let j=-1;j<=1;j++){
   if(j===1&&i%2===0){C(future,x+j*.545,.907,-.341,.332,.078,metal);C(future,x+j*.545,.952,-.341,.301,.019,gold)}
   else art(future,j===1?'archive':j<0?'history':'oldflat',x+j*.528,.881,-.371,.452,.369,0,0xfcecd2,-pi/2-.345)
  }
  B(future,x,.969,-.338,1.833,.027,.687,glass(.14),-.344);
  for(let j of [-1,1])B(future,x+j*.923,.956,-.338,.032,.044,.714,gold,-.344);
  B(future,x,1.114,-.047,1.87,.041,.055,shine);B(future,x,.85,-.667,1.88,.036,.052,gold);
  shadow(future,x,-.683,2.48,.8);
  C(future,x-.704,1.192,-.238,.026,.373,gold);C(future,x-.704,1.371,-.235,.148,.086,shine);
  add(future,geos.cap,0xdfad63,x-.704,1.414,-.236,.267,.23,.267)
 }
 solid(0,-.347,13.28,.704);
 for(let j of [-1,1]){
  let x=j*5.727;
  B(base,x,1.71,-7.621,4.986,3.42,.243,linen);
  B(base,x,.61,-7.481,5.019,1.22,.084,panel);
  for(let k of [-1,1])exhibit(base,k*j>0?'picture':'past',x+k*1.097,1.802,-7.44,1.871,1.21,0,dark);
  B(base,j*3.084,1.68,-7.56,.271,3.343,.21,pine);
  B(base,j*.917,1.724,-7.55,.113,3.45,.219,dark);
  B(base,j*1.942,3.03,-7.56,2.022,.114,.193,pine);
  B(base,j*2.946,.519,-7.143,.118,1.042,1.03,dark);
  solid(j*5.581,-7.591,5.45,.324);solid(j*.92,-7.592,.135,.21);solid(j*2.946,-7.191,.138,1.069)
 }
 B(base,0,3.304,-7.54,6.25,.498,.221,pine);
 for(let i=-6;i<=6;i++)C(base,i*.451,3.311,-7.406,.331,.078,0xb6a387,pi/2);
 // Short transverse photo rail and return to stair hall.
 for(let j=0;j<2;j++)frames(future,7.717,0,-5.64+j*2.251,1.342,-pi/2,j);
 solid(7.641,-4.26,1.002,4.56,()=>future.visible);
 B(stairs,5.535,.464,-3.873,2.231,.928,.18,panel);
 B(stairs,5.535,.987,-3.873,2.343,.106,.216,pine);
 for(let j of [-1,1]){
  B(stairs,5.535+j*1.038,.488,-5.156,.12,.978,2.714,panel);B(stairs,5.535+j*1.038,.99,-5.156,.143,.081,2.733,pine)
 }
 B(stairs,5.533,.019,-5.167,1.974,.042,2.505,0x362819);
 for(let j=0;j<8;j++)B(stairs,5.539,.051,-6.336+j*.297,1.92,.023,.277,0x976746-j*0x090502);
 solid(5.539,-5.122,2.283,2.81);
 // North gallery. Three break-out bays alternate with a clear bypass. The name moves into a niche.

 B(gallery,0,3.688,-13.022,16.4,.301,10.825,dark);
 for(let i=0;i<8;i++){
  C(gallery,-1.985+i*.653,3.399,-12.791,.129,10.31,i%2===0?steel:0x603d2a,pi/2);
  for(let j=0;j<4;j++){
   if(i%3)continue;
   let x=-1.94+i*.675,z=-8.886-j*2.263;
   C(gallery,x,3.11,z,.137,.28,metal);C(gallery,x,2.949,z,.129,.044,shine);
   glow(gallery,x,2.877,z,.49,0xffb859,.31);flatfx(gallery,x,.013,z,2.106,2.694,0xffb65b,.114,true)
  }
 }
 for(let j of [-1,1]){B(gallery,7.992*j,.006,-12.968,.32,.05,10.491,dark);B(gallery,7.93*j,1.78,-12.932,.16,3.744,10.388,linen)}
 cans(gallery,2.666,-11.698,7.662,3.055,-pi/2,.048,true);
 solid(2.535,-11.684,.388,7.855);
 B(gallery,2.956,1.484,-11.688,.581,3.085,7.697,pine);
 B(gallery,-2.513,1.799,-11.739,.171,3.632,7.919,linen);
 solid(-2.556,-11.731,.197,8.094);
 for(let k=0;k<3;k++){
   let z=-9.107-k*2.332;
   B(future,-2.329,1.615,z-1.103,.535,3.411,.161,linen);
   B(future,-2.365,2.864,z,.321,.805,2.176,linen);
   frames(wings,-2.035,0,z,1.234,pi/2-.21,k);
   solid(-1.765,z,1.13,1.816,()=>future.visible);
   flatfx(future,-1.367,.011,z,2.51,1.89,0xffb259,.136,true);
   light(future,-1.289,2.107,z,0xffcd8d,2.1,3.805,1.62)
 }
 cans(now,-1.687,-11.68,7.71,3.106,pi/2,.032,true);solid(-1.516,-11.661,.493,7.829,()=>now.visible);
 for(let j of [0,1,2,3,4]){
  const c='蘇北電影院'[j];
  letters(now,c,-.811+j*.233,1.153,-9.6-j*1.04,1.538,2.201,'#fd2e27',null,0,'serif',1.01);
  B(now,-.817+j*.233,.077,-9.691-j*1.049,1.416,.154,.397,metal);
  solid(-.819+j*.233,-9.6-j*1.04,1.433,.456,()=>now.visible);
  letters(inset,c,-2.214+j*.431,1.656,-16.122,.457,.683,'#ff3932',null,0,'serif',.86)
 }
 B(inset,-1.327,1.637,-16.211,2.246,2.825,.135,dark);
 solid(-1.327,-16.223,2.21,.159,()=>future.visible);
 // Actual observation window and a clear viewing margin, plus the western screening bay.
 B(gallery,0,1.934,-18.449,16.693,4.279,.175,linen);
 B(gallery,0,.541,-18.288,16.409,1.082,.184,panel);
 B(gallery,2.788,1.879,-18.147,5.146,2.424,.222,dark);
 art(gallery,'foyer',2.788,1.873,-18.021,4.933,2.143);
 B(gallery,2.788,.821,-17.97,5.186,.126,.317,oak);
 for(let xx of [1.615,3.912])B(gallery,xx,1.92,-17.973,.06,2.196,.082,pine);
 desk(future,4.969,.429,-15.507,2.671,.412,oak,dark);
 solid(4.969,-15.507,2.73,.427,()=>future.visible);
 B(gallery,-5.211,1.66,-12.754,5.238,3.332,.194,panel);
 B(gallery,-6.176,1.703,-15.587,3.106,3.46,5.413,dark);
 B(future,-3.801,1.554,-15.53,2.624,3.108,5.296,0x672520);
 solid(-5.351,-15.496,5.55,5.656);
 for(let x of [-3.91,-2.73])B(future,x,1.502,-15.916,.184,3.005,.435,ruby);
 B(gallery,4.471,1.65,-11.589,2.793,3.299,7.369,0x382419);solid(4.461,-11.683,2.875,7.475);
 solid(-5.287,-10.081,5.474,4.943);solid(6.472,-11.682,2.78,7.508);
 solid(2.722,-18.094,5.208,.447);
 restrict(-7.683,-17.765,7.72,-.252);
 portalSet((x,z)=>{
  if(chapter()===2&&z< -7.961)return 3;
  if(chapter()===3&&z> -7.194)return 2;
  if(chapter()===3&&z< -17.305&&x>0&&x<5.8)return 4
 });
 light(base,-1.583,2.815,-2.256,0xffe2aa,11,11,1.64);light(base,4.628,2.823,-4.96,0xf7e4c6,9,7,1.66);
 light(gallery,1.11,2.624,-11.65,0xffc98e,9,9.507,1.7);light(gallery,2.715,2.702,-16.967,0xffebd2,7,6.4,1.56);
 toggle((ch,m)=>{now.visible=m==='now';future.visible=!now.visible;ambient.intensity=ch===2?1.84:1.182;sun.intensity=ch===2?1.47:.652});
 positions((n,m,compact)=>n===2?{
   home:[-6.626,1.631,-3.604,.462,1.742,-3.576,compact?92:74],
   atrium:[3.256,1.723,-3.146,-1.532,-2.667,-5.129,compact?77:60],
   seat:[-4.566,1.613,-2.066,-1.657,.966,-.595,compact?90:72],
   way:[-2.003,1.652,-6.104,.018,1.412,-9.958,compact?88:74],
   stair:[4.025,1.646,-6.848,5.502,.226,-4.612,70]
 }:{
   home:compact?[.287,1.58,-7.923,-.885,1.332,-12.728,93]:[.549,1.52,-7.974,-.058,1.515,-13.385,73],
   shelf:[1.588,1.538,-8.683,-1.917,1.19,-9.618,compact?81:64],
   reel:[.168,1.622,-9.795,2.632,1.509,-11.738,compact?83:63],
   end:[1.588,1.626,-14.026,2.232,1.568,-17.932,compact?90:74],
   enter:[.02,1.631,-16.898,-3.621,1.556,-16.872,69]
 })
}


function auditorium(ctx){
 const {T,V,root:g,scene,pi,tau,limit,mix,random,white,metal,walnut,red,gold,add,geos,B,C,P,O,rod,group,light,setup,matter,bright,canvas,tex,mapped,art,crop,timber,grad,glass,flatfx,shadow,glow,letters,tile,exhibit,restrict,solid,portalSet,high,toggle,positions,animate,fresh,renew,defer,pass,note,chapter,mode,mobile,here}=ctx;
 const {pine,sand,ruby,dark,oak,panel,linen,beam,green,shine,copper,steel,desk,chair,trusses,film,cans,arch,opening,frames}=kit(ctx);
 const old=group(g),hotel=group(g),glasswall=group(hotel),solidBay=group(hotel),louver=group(hotel),tree=group(hotel),observatory=group(hotel),rear=group(hotel),canopy=group(hotel),curtains=group(old);
 const [sky,sun]=setup(0xfff3df,0xbca48c,2.05,0xffecc4,1.89,[2.3,7.7,-16.72],[0,0,3.594],16,true);
 scene.fog=new T.FogExp2(0x86796a,.009);
 const h=8.07,under=4.13,lightWood=timber(0xb08b63),lightPine=timber(0xc49e6c,'vertical'),fabric=timber(0xa48167,'stucco');
 tile(g,0,0,19.419,27.34,0xb8aa99,0,1.3);
 trusses(g,h,0,0,19.42,27.674,10,2.615);
 for(let i of [-1,1]){
  B(g,i*9.775,h/2+.268,0,.21,h+.556,27.656,linen);
  B(g,i*9.599,1.732,0,.173,3.474,27.572,lightWood);
  B(g,i*9.451,.171,0,.128,.273,27.682,dark);
  B(g,i*9.466,3.492,0,.148,.085,27.68,gold);
  for(let j=-5;j<=4;j++){
    let z=j*2.724;
    B(g,i*9.344,4.056,z,.319,8.12,.331,beam);
    B(g,i*9.292,7.863,z,.468,.446,.547,oak);
    B(g,i*9.373,2.453,z+1.347,.091,.61,.212,dark);B(g,i*9.261,2.426,z+1.347,.163,.402,.156,shine);
    opening(g,i*9.477,z+1.35,2.017,1.17,-i*pi*.5,6.26,false);
    B(g,i*9.381,4.687,z+1.236,.102,2.514,2.681,lightPine);
    for(let k=0;k<21;k++)B(g,i*9.294,4.676,z+.131*k,.052,2.37,.041,oak)
  }
 }
 for(let z of [-13.621,13.644])for(let j=0;j<17;j++)B(g,0,8.203+.158*j,z,19.46-j*1.139,.185,.289,linen);
 B(g,0,4.125,13.64,19.42,8.244,.219,linen);
 // Reconstructed balcony and stalls. Only the totals are documented. Rows are hypothetical.
 B(old,0,4.173,-13.587,19.452,8.354,.151,walnut);
 B(old,0,.312,-11.674,19.362,.629,4.01,pine);
 B(old,0,.619,-9.764,19.183,.076,.222,gold);
 B(old,0,4.251,-12.791,18.965,7.638,.242,ruby);
 for(let j=-77;j<=77;j++){
  const x=j*.123;
  B(old,x,4.148,-12.543+.123*Math.cos(j*.98),.133,7.143,.26,[0x57201d,0x6d221f,0x8b312d,0x923731][Math.abs(j%4)])
 }
 for(let j of [-1,1]){
  B(old,j*7.379,4.167,-12.124,.221,7.1,.24,0xd49e5c);
  B(old,j*7.206,4.167,-12.171,.036,6.98,.042,shine);
  for(let k=0;k<3;k++)B(old,j*8.488,.094+.198*k,-9.123-.195*k,1.397,.181,.204,oak)
 }
 B(old,0,4.086,-12.26,13.174,6.334,.188,0x251f1e);
 B(old,0,4.098,-12.114,12.81,6.023,.091,bright(0xf9deac));
 const projected=crop('screen','projected',[.285,.312,.374,.219],1.948);
 art(old,projected,0,4.091,-12.059,12.661,5.889);
 flatfx(old,0,.648,-10.723,13.92,4.364,0xffbb65,.438,true);
 for(let i of [-1,1])for(let j=-3;j<=3;j++){
  let x=i*4.72,z=j*3.311;C(old,x,7.249,z,.029,1.735,steel);C(old,x,6.398,z,.74,.097,oak);C(old,x,6.289,z,.64,.155,shine);glow(old,x,6.145,z,2.02,0xffc970,.29)
 }
 for(let i of [-1,1,0]){
  B(old,i*8.956,.014,1.763,i===0?1.128:.812,.026,21.713,ruby);
  for(let k of [-1,1])B(old,i*8.956+k*(i===0?.539:.394),.031,1.755,.027,.006,21.692,gold)
 }
 const oldwood=timber(0x744332),oldRed=timber(0x782824,'stucco'),seatTop=timber(0x9d4034);
 function seat(x,y,z,u){
   B(old,x,y+.416,z,.448,.079,.423,u?seatTop:oldRed);
   B(old,x,y+.639,z+.223,.449,.411,.061,u?oldwood:oldRed,.076);
   B(old,x,y+.841,z+.246,.459,.045,.086,oldwood);
   B(old,x,y+.24,z,.079,.415,.215,metal);
   B(old,x+.221,y+.612,z,.037,.051,.441,oldwood);
 }
 // 23 × 34 and 7 × 32 are one possible distribution, not a historical seating chart.
 for(let j=0;j<23;j++){
  const z=-8.255+.874*j;
  for(let s of [-1,1]){
   for(let k=0;k<17;k++)seat(s*(.838+k*.474),0,z,j%2===1);
   shadow(old,s*4.623,z,12.576,1.327,.02,.56)
  }
 }
 B(old,0,4.267,6.702,19.311,.982,.23,pine);
 B(old,0,4.757,6.639,19.452,.116,.253,oak);
 B(old,0,4.519,6.581,19.211,.046,.037,gold);
 for(let j=0;j<7;j++){
  const z=7.598+.869*j,y=under+.233*j;
  B(old,0,y-.216,z-.065,19.39,.428,.929,oak);
  if(!j)B(old,0,y-.133,6.857,19.34,.274,.861,oak);
  for(let s of [-1,1])for(let k=0;k<16;k++)seat(s*(.841+k*.479),y,z,j%2===0);
  B(old,0,y+.008,z,1.17,.016,.88,ruby);
 }
 const wallwash=light(old,0,4.74,-9.003,0xffe1b9,49,17,1.54);
 light(old,1.54,5.46,1.961,0xffb06e,32,16,1.58);
 // A transparent end wall and a separate existing side screen. Neither belongs to the proposal.
 const outdoors=crop('glass','garden',[0,.194,1,.412],3.633);
 art(glasswall,outdoors,0,3.325,-16.325,24.771,8.75,0,0xfffbee);
 B(glasswall,0,7.428,-13.472,19.377,1.684,.249,linen);
 B(glasswall,0,6.357,-13.414,19.316,.31,.399,metal);
 for(let j=-5;j<=5;j++){
  let x=j*1.88;
  B(glasswall,x,3.081,-13.423,.073,6.229,.183,0x373630);
  B(glasswall,x,3.093,-13.196,.035,6.146,.439,glass(.284,0xc2dfe3));
  if(j<5){B(glasswall,x+.943,3.057,-13.394,1.773,6.109,.044,glass(.105));B(glasswall,x+.943,.06,-13.41,1.841,.12,.181,metal)}
 }
 flatfx(glasswall,0,.018,-11.566,21.541,9.251,0xffebca,.264,true);
 B(hotel,-9.09,3.584,-6.003,.226,3.13,5.675,0x4d4130);
 B(hotel,-8.954,3.597,-6.003,.063,2.932,5.472,0xe9e2cc);
 B(hotel,-8.882,5.151,-6.007,.113,.153,5.885,0x282727);
 // The observation window at the previous upper-seating line is a viewpoint, not an entrance.
 B(observatory,0,under-.232,10.13,19.41,.475,7.136,oak);
 B(observatory,0,2.19,6.603,19.388,4.385,.247,lightPine);
 for(let x of [-6.13,6.13])B(observatory,x,6.065,6.612,7.224,4.088,.226,linen);
 B(observatory,0,under+.398,6.611,19.4,.802,.273,lightWood);
 B(observatory,0,7.64,6.624,19.4,1.073,.271,linen);
 B(observatory,0,5.911,6.592,5.222,2.277,.038,glass(.055));
 B(observatory,0,under+.815,6.589,5.355,.086,.437,oak);
 for(let x of [-2.557,-1.206,1.206,2.557])B(observatory,x,5.983,6.593,.063,2.197,.132,beam);
 for(let s of [-1,1]){
  B(observatory,s*4.058,5.722,10.477,.23,3.336,7.591,linen);
  exhibit(observatory,'oldflat',3.882,5.928,9.351,2.117,1.406,-pi/2,dark);
  exhibit(observatory,'past',-3.882,5.928,9.351,2.117,1.406,pi/2,dark)
 }
 B(observatory,0,7.363,10.112,8.366,.283,7.133,linen);
 for(let j=0;j<93;j++)B(hotel,-9.2+j*.2,2.553,6.433,.082,3.594,.132,0x906e4c);
 const print=crop('lounge','woodcut',[.535,.275,.18,.379],.718);
 B(hotel,0,2.548,6.214,3.29,3.96,.17,dark);
 art(hotel,print,0,2.548,6.108,3.137,3.813,pi);
 B(hotel,0,4.787,6.307,3.221,.062,.177,shine);
 for(let t of [-1,1]){
   B(hotel,t*5.788,1.79,6.298,4.805,3.069,.224,pine);
   for(let j=0;j<3;j++){
    B(hotel,t*5.788,.833+j*.89,6.096,4.626,.795,.153,0x98623c);
    for(let k=0;k<19;k++){
     const hh=.248+random()*.423;B(hotel,t*5.788-2.108+k*.229,.448+j*.89+hh/2,5.932,.187,hh,.269,[linen,pine,oak,metal,0xdbcdb9][Math.floor(random()*5)])
    }B(hotel,t*5.788,1.198+j*.89,5.824,4.68,.062,.055,shine)
   }
 }
 // Ring of built-in seats embracing the trees. Only one infill bay changes.
 const px=[-2.64,-.88,.88,2.64],arms=[-1,1],cc=timber(0x885635),softSeat=timber(0x573a32,'stucco');
 const internal=group(canopy,0,0,-1.115);
 for(let s of arms){
   B(internal,s*2.862,3.241,0,.187,.211,5.898,cc);
   B(internal,s*4.321,3.241,0,.132,.211,10.43,cc);
   B(internal,0,3.242,5.093*s,8.73,.207,.133,cc);
   B(internal,0,3.241,2.766*s,5.854,.181,.182,cc);
   B(internal,0,3.221,3.914*s,8.618,.144,2.263,oak);
   for(let j=0;j<4;j++){
    let z=px[j],x=s*2.892;
    B(internal,x,1.596,z,.143,3.169,.142,lightWood);
    B(internal,x+s*.086,1.738,z,.049,.48,.082,metal);
    B(internal,x+s*.116,1.761,z,.038,.386,.061,shine);
    B(internal,x,3.095,z,.237,.112,.219,metal);
    glow(internal,x+s*.147,1.758,z,.897,0xffc066,.276);
    B(internal,x+s*.631,3.161,z,1.458,.164,.106,cc)
   }
   for(let j=0;j<3;j++){
    let zz=px[j]+.88,x=s*3.036;
    B(internal,x,.301,zz,.696,.212,1.698,oak);
    B(internal,x,.453,zz,.696,.121,1.692,softSeat);
    C(internal,s*2.852,.719,zz,.211,1.511,softSeat,pi/2);
    for(let i of arms)B(internal,x,.141,zz+i*.589,.434,.284,.106,cc);
    let bay=s===1&&j===1?solidBay:internal;
    B(bay,s*3.612,3.236,zz-(bay===solidBay?1.115:0),1.437,.126,1.701,oak)
   }
   for(let z of [-.885,.885]){
    C(internal,3.617,.336,z,.051,.67,steel);C(internal,3.617,.676,z,.436,.041,sand)
   }
 }
 for(let j=-2;j<=2;j++)B(louver,3.605,3.231,-1.115+j*.32,1.39,.071,.056,lightWood);
 B(tree,0,.127,-1.106,5.54,.256,5.474,0x826949);
 for(let j=0;j<116;j++)O(tree,random()*5.206-2.612,.275,-3.61+random()*5.073,.13+random()*.27,.09+random()*.196,.151+random()*.17,[0xcab895,0x897760,0xb6b0a5,0x867e73][j%4]);
 const leafColor=[0x3d522d,0x354b2b,0x6b7738,0x75814b,0x92a855,0x5e703f];
 for(let i=0;i<8;i++){
  let x=-2.31+random()*4.341,z=-3.352+random()*4.33;const top=2.541+random()*2.443,xb=x+random()*.532;
  rod(tree,[x,.226,z],[xb,top,z],.101,0x66503b,.1,true);
  for(let j=0;j<8;j++){
   let xp=xb+random()*1.735-.883,zp=z+random()*1.733-.857,y=top-1.691+random()*1.944;
   rod(tree,[xb-.14,Math.max(y-.825,.31),z],[xp,y,zp],.033,0x554738);
   for(let k=0;k<28;k++){
     const v=random()*tau,a=random()*tau,l=random()*.687;
     add(tree,geos.leaf,leafColor[(i+j+k)%6],xp+Math.sin(v)*l,y+.434*Math.sin(a)*l,zp+Math.cos(v)*l,.156,.04,.105,random()*.715,v,random()*.61)
   }
  }
 }
 shadow(hotel,0,-1.127,13.527,14.804,.017,.62);
 // Existing waiting groups and tables. Hospitality use remains unchanged.
 for(let j of [-1,1]){
   B(hotel,0,.328,3.627+j*1.3,3.171,.367,.757,linen);
   B(hotel,0,.667,3.627+j*1.615,3.171,.807,.224,fabric);
   B(hotel,0,.561,3.627+j*1.247,2.991,.122,.641,linen);
   for(let k of [-1,1])B(hotel,k*1.47,.504,3.62+j*1.29,.196,.495,.684,oak);
   chair(hotel,j*2.373,0,3.67,j*pi/2,softSeat,.763,true)
 }
 desk(hotel,0,.386,3.6,1.51,1.121,lightWood,dark);B(hotel,.318,.428,3.711,.269,.041,.276,linen);C(hotel,-.38,.59,3.784,.21,.38,0x787555);
 for(let j=-3;j<=3;j++){
   let x=j*2.488,z=-10.158-(j%2)*.733;
   C(hotel,x,.095,z,.643,.125,steel);C(hotel,x,.396,z,.103,.68,steel);C(hotel,x,.777,z,1.197,.079,sand);
   for(let a of [0,2.093,4.186])chair(hotel,x+.955*Math.sin(a),0,z+.955*Math.cos(a),a,lightWood,.556,true);
   C(hotel,x,.968,z,.118,.321,linen);shadow(hotel,x,z,3.856,3.556)
 }
 B(hotel,8.083,.467,-.119,1.346,.934,10.278,lightWood);
 B(hotel,8.083,.988,-.119,1.496,.106,10.519,linen);B(hotel,7.378,.941,-.119,.035,.042,10.02,shine);
 B(hotel,7.818,3.232,-.119,3.289,.289,11.118,pine);
 for(let j=0;j<5;j++){
  let z=-4.227+j*1.979;
  B(hotel,8.293,1.665,z,.197,1.17,.061,0x5d3523);
  C(hotel,7.693,1.267,z,.057,.436,steel);
  add(hotel,geos.cap,shine,7.69,1.53,z,.536,.546,.536);glow(hotel,7.642,1.504,z,1.263);
  C(hotel,6.854,.389,z,.067,.715,metal);C(hotel,6.854,.747,z,.45,.107,dark)
 }
 for(let i of [-1,0,1]){
  let z=-3.187+3.205*i;
  desk(hotel,-6.848,.537,z,1.343,1.42,oak,dark);
  for(let s of [-1,1])chair(hotel,-6.823+s*1.08,0,z,s*pi/2,fabric,.741,true)
 }
 light(hotel,0,6.315,-1.55,0xffe4b6,48,18,1.71);light(hotel,1.239,3.547,4.63,0xffc585,14,9,1.65);
 light(hotel,5.988,2.738,-1.187,0xffc58a,9,8.351,1.66);light(hotel,-.359,5.841,-10.387,0xf2f7ff,39,19,1.69);
 // Separate navigation bounds avoid any passage through the overlook.
 solid(.112,-1.115,6.951,5.858,()=>chapter()===5);
 solid(0,3.748,5.74,3.143,()=>chapter()===5);
 solid(7.989,-.11,2.967,10.377,()=>chapter()===5);
 for(let j of [-1,0,1])solid(-6.8,-3.187+3.205*j,3.062,1.62,()=>chapter()===5);
 for(let j=-3;j<=3;j++)solid(j*2.488,-10.158-(j%2)*.733,1.991,2.083,()=>chapter()===5);
 function level(x,z){return chapter()===4?under:0}
 high(level);
 toggle((n,m,transition,from)=>{
   old.visible=m==='past';hotel.visible=!old.visible;
   if(n===4)restrict(-3.28,6.909,3.28,7.328);else restrict(-8.858,-12.756,8.779,5.749);
   sky.intensity=m==='past'?.99:1.563;sun.intensity=m==='past'?.343:1.75;
   solidBay.visible=m!=='light';louver.visible=!solidBay.visible;
   if(transition&&m==='light'){animate(625,t=>{louver.scale.y=.99+t*.01})}
   fresh()
 });
 positions((n,m,compact)=>n===4?{
   home:[0,5.777,7.297,0,2.695,-6.426,compact?89:65],
   tree:[.006,5.773,7.089,.008,.187,-1.012,compact?89:73],
   screen:[-.172,5.749,7.081,.029,3.796,-12.727,compact?76:43],
   across:[1.016,5.646,7.278,-5.718,3.253,-6.472,compact?88:68]
 }:{
   home:[5.953,1.545,-1.115,.01,1.722,-1.116,compact?93:74],
   slat:[5.476,1.554,-.934,2.217,3.414,-1.107,compact?92:75],
   side:[-4.377,1.606,-2.031,-9.541,3.546,-5.815,compact?80:64],
   garden:[.021,1.637,-5.167,.105,2.391,-13.363,compact?93:72],
   wall:[-4.311,1.571,4.414,-.593,2.034,4.355,compact?92:71],
   foyer:[-4.893,1.683,4.814,.456,2.621,-1.016,compact?88:76],
   roof:[4.756,1.586,-6.953,-.84,6.394,.493,compact?88:73]
 })
}


function screen(ctx){
 const {T,V,root:g,scene,pi,tau,limit,mix,random,white,metal,walnut,red,gold,add,geos,B,C,P,O,rod,group,light,setup,matter,bright,canvas,tex,mapped,art,crop,timber,grad,glass,flatfx,shadow,glow,letters,tile,exhibit,restrict,solid,portalSet,high,toggle,positions,animate,fresh,renew,defer,pass,note,chapter,mode,mobile,here}=ctx;
 const {pine,sand,ruby,dark,oak,panel,linen,beam,green,shine,copper,steel,desk,chair,trusses,film,cans,arch,opening,frames}=kit(ctx);
 const day=group(g),night=group(g),curt=group(g),sides=group(g),daylight=group(day),lights=group(night),seatGroup=group(night),display=group(night);
 // A 5.40 by 5.40 m trial layout inside the public upper floor. Step-free furniture moves within the room.
 const [sky,sun]=setup(0xffefdb,0xb6a288,1.82,0xffdaab,1.26,[-3.184,3.021,2.076],[0,.19,-1],5,true);
 scene.background=new T.Color(0x3a302c);scene.fog=new T.FogExp2(0x84513e,.018);
 tile(g,0,.379,6.491,7.196,0x988776);
 trusses(g,3.447,0,.226,6.533,6.754,4,.856,0);
 const burgundy=timber(0x781e19,'vertical'),back=timber(0x441b19,'vertical');
 B(g,0,1.853,-2.914,6.899,3.888,.152,linen);
 B(g,0,.601,-2.802,6.782,1.204,.108,panel);
 B(g,0,1.867,4.052,6.748,4.165,.211,dark);
 B(g,0,4.085,-2.934,6.751,.945,.174,linen);B(g,0,4.075,3.894,6.531,.918,.289,dark);
 for(let i of [-1,1]){
   B(g,i*3.227,1.925,.191,.162,3.85,7.612,linen);
   B(g,i*3.126,.604,.24,.094,1.208,7.587,panel);
   B(g,i*2.604,2.957,0,.094,.099,5.341,ruby);
   for(let j of [-1,1]){
    B(g,i*2.604,1.474,j*2.602,.117,2.949,.112,ruby);
    B(g,i*2.604,.035,j*2.602,.269,.071,.278,steel)
   }
   B(g,0,2.967,i*2.592,5.305,.101,.123,ruby);
   B(g,i*2.416,2.898,0,.035,.037,5.126,copper);
   for(let j of [-1,0,1]){
      let z=j*1.993;C(g,i*2.356,2.806,z,.112,.202,metal);C(g,i*2.356,2.704,z,.109,.039,shine);
      glow(g,i*2.356,2.659,z,.837,0xfab758,.233)
   }
 }
 for(let i=-1;i<=1;i++)opening(g,-3.016,i*1.988,1.321,1.985,pi/2,.933);
 cans(g,3.039,-.404,4.884,2.023,-pi/2,.641,false);
 B(g,2.94,.327,-.437,.317,.653,4.911,oak);
 B(g,0,2.99,-2.313,3.118,.119,.112,0xefe9dc);
 C(g,0,3.172,.046,.06,.545,metal);
 B(g,0,2.897,.056,.431,.153,.347,linen);
 C(g,-.109,2.897,-.131,.112,.091,metal,pi/2);
 C(night,-.109,2.897,-.183,.071,.012,shine,pi/2);glow(night,-.109,2.897,-.19,.481,0xffdae2,.421);
 // Sliding textile enclosure and stacked seating states are mutually exclusive.
 function pleats(v,n,x,z,w,ry){
  for(let j=0;j<n;j++){
    let a=(j-(n-1)*.5)*w,px=x+Math.cos(ry)*a,pz=z-Math.sin(ry)*a;
    let m=[0x501b18,0x692219,0x8d3226,0x732419,0x561817][j%5];
    C(v,px,1.464,pz,w*1.706,2.868,m);
    if(!(j%2))C(v,px+Math.sin(ry)*w*.41,1.444,pz+Math.cos(ry)*w*.41,w*.768,2.843,m)
  }
 }
 pleats(night,60,0,-2.516,.089,0);
 for(let s of [-1,1]){
    pleats(night,56,s*2.496,0,.094,-s*pi/2);
    for(let t of [-1,1]){
      pleats(daylight,6,s*2.394,t*2.319,.093,-s*pi/2);
      B(daylight,s*2.394,1.206,t*2.319,.216,.074,.603,oak)
    }
    pleats(g,12,s*2.155,2.693,.093,pi);
    B(g,s*2.181,1.318,2.643,1.182,.091,.226,oak)
 }
 const slide=crop('screen','projected',[.285,.312,.374,.219],1.948);
 B(display,0,1.892,-2.306,2.814,1.701,.031,bright(0xe9dfcd));
 art(display,slide,0,1.898,-2.277,2.743,1.478,0,0xfff8e7);
 B(display,0,1.045,-2.29,2.906,.036,.034,0x56382a);
 B(night,0,2.879,-2.308,2.816,.25,.024,bright(0xe9dfcd));
 // A very faint projection cone is visible only in the dark configuration.
 const projection=group(night,0,0,0);
 const faces=[[[-.1,2.887,-.19],[-1.38,2.613,-2.237],[1.38,2.613,-2.237]],
 [[-.1,2.887,-.19],[-1.38,1.153,-2.237],[1.38,1.153,-2.237]]];
 for(let f of faces){
   const geo=new T.BufferGeometry();geo.setFromPoints(f.map(a=>new V(...a)));
   const lens=new T.Mesh(geo,new T.MeshBasicMaterial({color:0xffeece,side:T.DoubleSide,transparent:true,opacity:.032,depthWrite:false,blending:T.AdditiveBlending}));
   projection.add(lens)
 }
 for(let i of [-1,1])for(let j=0;j<2;j++)for(let k=0;k<3;k++){
   const x=i*(.891+j*.636),z=-.418+k*.984;
   chair(seatGroup,x,0,z,0,0x85342a,.548);
   solid(x,z,.551,.541,()=>night.visible)
 }
 for(let s of [-1,1]){
  B(daylight,s*1.331,1.22,-2.68,.064,.063,.014,metal);
  for(let j of [-1,1])exhibit(daylight,j===1?'history':'oldflat',s*1.711,1.954+j*.353,-2.72,.863,.536,0,dark);
  for(let k=0;k<3;k++)chair(daylight,(k-1)*.654,0,s*.837,s<0?pi:0,0x8b352b,.521)
 }
 exhibit(daylight,'past',0,1.951,-2.692,1.944,1.153,0,dark);
 desk(daylight,0,.765,0,1.822,.921,oak,metal);
 for(let j=0;j<4;j++)art(daylight,['history','picture','past','archive'][j],-.611+.393*j,.78,-.026+j%2*.143,.279,.237,0,0xfbefda,-pi/2);
 for(let i=0;i<6;i++)chair(daylight,-1.942,.106*i,-1.878+i*.031,pi,0x803024,.537);
 solid(0,0,1.953,2.425,()=>day.visible);solid(-1.942,-1.799,.616,.79,()=>day.visible);
 flatfx(daylight,-1.788,.016,.24,3.164,5.426,0xffbc6c,.224,true);
 flatfx(display,0,.007,-1.74,3.861,2.179,0xffd9b1,.097,true);
 const movieLight=light(night,0,1.857,-2.024,0xffdfc5,6.976,6.113,1.62);
 light(g,-1.863,2.61,2.017,0xffb577,4,7,1.61);light(g,2.029,2.531,1.387,0xffbe7e,3.97,7,1.66);
 light(daylight,-.816,3.027,-.488,0xffe3bb,11.21,8,1.69);
 restrict(-2.273,-2.099,2.263,3.774);
 solid(-2.169,2.662,1.115,.174);solid(2.169,2.662,1.115,.174);
 toggle((n,m,action)=>{
  night.visible=m!=='talk';day.visible=!night.visible;sky.intensity=day.visible?1.876:.751;sun.intensity=day.visible?1.533:.251;
  if(action&&night.visible){
    animate(920,t=>{movieLight.intensity=6.976*t;display.scale.set(1,Math.max(.012,t),1);display.position.y=2.737*(1-t)})
  }else{display.scale.set(1,1,1);display.position.y=0;movieLight.intensity=6.976}
 });
 const roll=group(g);
 positions((n,m,compact)=>({
   home:[0,1.571,3.578,0,1.481,-1.763,compact?98:63],
   aisle:m==='talk'?[1.689,1.599,1.837,-.184,1.145,-.372,compact?89:68]:[.043,1.184,1.163,-.088,1.667,-2.14,compact?96:66],
   left:m==='talk'?[-1.962,1.57,1.913,0,1.161,0,compact?87:72]:[-2.075,1.601,.924,.089,1.379,-1.83,compact?95:79],
   screen:[m==='talk'?-1.512:.137,1.57,-.518,.083,1.887,-2.314,compact?95:63],
   back:[.073,1.56,-1.692,.073,1.297,1.606,compact?99:78]
 }))
}
return {front,upper,auditorium,screen}
})();

