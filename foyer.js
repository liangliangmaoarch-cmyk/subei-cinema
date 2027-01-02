'use strict';
window.CinemaSets=(()=>{
const cinemaLetters=[[[287,246,203,246,203,177,287,177],[434,246,350,246,350,177,434,177],[287,366,203,366,203,295,287,295],[434,366,350,366,350,295,434,295],[186,78,182,49,176,21,170,-6,162,-32,155,-57,147,-83,72,-61,83,-36,93,-10,102,16,110,42,116,66,120,89],[224,-60,225,-37,225,-13,224,12,223,35,221,56,218,76,279,80,283,59,286,36,289,12,291,-12,292,-35,291,-58],[349,-55,347,-32,343,-10,340,12,335,34,330,55,324,75,389,81,402,31,411,-11,415,-47],[467,-46,458,-3,446,38,431,78,493,93,503,70,512,49,519,30,526,10,533,-10,540,-31],[242,483,235,474,228,464,219,454,209,443,199,431,188,418,323,418,358,483],[141,367,135,361,129,355,123,348,117,342,111,336,105,329,94,338,84,346,74,354,65,361,55,368,44,375,67,392,88,408,107,425,125,442,142,459,158,478,173,496,188,516,202,538,215,560,229,585,242,612,252,606,262,602,272,598,282,594,294,589,309,584,315,581,319,578,320,576,319,573,316,569,309,565,301,559,291,549,278,534,351,534,368,534,383,534,396,534,407,534,418,534,427,535,435,536,443,536,450,536,457,537,463,538,469,539,397,418,419,418,439,418,456,418,471,419,487,420,503,421,502,412,501,402,500,392,499,383,499,373,499,362,499,179,499,168,499,157,500,147,501,137,502,127,503,118,492,119,480,119,469,120,457,121,445,121,432,122,417,122,402,122,384,122,366,122,345,122,321,122,298,122,276,122,258,122,241,122,225,122,210,122,197,121,185,121,172,120,161,119,149,119,137,118,138,129,139,139,140,148,141,158,141,168,141,180],[695,470,663,465,637,462,614,459,595,457,576,455,558,454,556,463,554,472,550,482,546,492,539,505,529,520,548,520,567,520,584,520,600,521,615,522,630,523,645,524,660,526,676,528,691,530,707,533,725,536,746,540,765,544,784,548,803,553,825,560,851,568,859,555,868,543,878,531,888,520,897,510,905,502,908,499,909,496,909,493,907,491,904,490,899,490,886,491,873,491,860,491,845,490,827,488,805,485,798,484,790,483,783,482,776,481,769,480,762,479,762,362,825,363,878,366,921,371,921,295,901,297,879,300,853,302,826,303,800,304,774,304,788,278,801,255,814,234,828,215,841,196,855,180,869,164,885,149,900,134,918,121,936,107,956,93,931,73,911,51,897,25,868,53,843,82,820,112,799,145,780,182,762,222,762,8,762,-8,762,-25,762,-43,763,-62,764,-82,765,-103,690,-103,692,-82,693,-61,694,-42,695,-25,695,-8,695,8,695,228,685,203,674,180,664,158,655,139,645,120,635,103,625,87,615,71,604,56,593,41,582,27,570,12,562,25,553,36,544,46,534,55,524,64,513,72,541,99,568,130,597,166,625,207,651,253,676,304,648,304,621,303,594,302,570,300,548,298,529,295,529,371,575,366,630,363,695,362],[399,570,330,570,330,635,279,635,230,634,183,632,140,631,101,629,67,626,67,706,102,704,140,702,183,700,229,699,278,698,330,698,330,705,330,713,330,721,329,730,329,739,328,748,327,757,326,766,326,776,325,784,324,792,323,799,337,797,351,795,366,794,380,793,393,792,407,792,412,792,415,790,416,788,416,785,414,782,410,779,406,776,403,773,401,770,400,767,399,762,399,755,399,698,596,698,596,711,595,727,594,746,593,765,591,781,589,796,603,794,617,792,632,791,646,790,659,789,673,789,678,789,681,787,682,784,682,782,680,779,676,776,672,773,669,770,667,767,666,764,665,759,665,752,665,698,719,698,770,699,818,700,862,702,901,704,936,706,936,626,901,629,862,631,818,633,770,634,719,635,665,635,665,567,596,567,596,635,399,635]],[[619,438,671,469,715,498,752,525,784,550,812,576,837,602,847,587,857,572,868,557,880,543,892,530,903,519,908,514,911,510,912,506,910,504,904,502,895,500,889,498,879,494,866,488,848,480,828,470,805,458,779,444,751,429,720,412,688,394,654,375,619,355,619,71,619,60,621,51,623,42,626,35,631,29,638,24,645,21,655,18,667,16,681,14,697,13,716,13,737,13,756,15,771,16,784,20,795,26,804,34,812,45,819,60,824,78,828,100,832,126,836,158,856,140,874,126,891,116,907,108,923,104,938,101,926,64,915,34,904,8,893,-13,880,-30,866,-43,849,-53,829,-60,806,-64,780,-67,750,-68,714,-69,677,-69,645,-67,618,-65,597,-61,579,-56,565,-49,554,-40,547,-28,542,-14,538,4,537,25,536,49,536,659,536,684,535,707,534,730,533,749,532,766,531,779,548,778,565,777,582,776,598,776,614,776,628,776,636,775,642,774,644,771,644,767,641,762,634,756,626,748,621,739,619,728],[152,442,140,442,129,442,118,441,109,440,98,439,87,437,87,528,98,526,109,525,118,524,129,523,140,523,152,523,318,523,318,631,318,664,317,693,316,720,314,743,311,760,308,770,327,768,345,767,362,766,378,765,393,765,407,766,424,765,427,759,414,747,409,743,406,738,403,732,401,727,400,721,400,715,400,82,401,27,403,-27,406,-81,309,-81,311,-54,314,-27,316,0,317,28,318,60,318,96,277,77,239,59,205,42,174,26,145,11,118,-3,111,13,102,31,92,50,82,69,72,86,62,102,82,105,101,108,119,111,137,115,156,119,176,124,196,129,217,135,239,142,263,150,289,159,318,170,318,442]],[[420,169,204,169,204,105,420,105],[496,105,716,105,716,169,496,169],[496,16,497,4,501,-6,508,-12,519,-15,536,-19,561,-21,573,-22,586,-22,602,-22,619,-23,636,-23,654,-23,672,-23,690,-23,708,-22,726,-22,743,-22,758,-21,775,-20,790,-18,803,-16,814,-12,823,-7,830,0,836,7,841,17,844,28,846,42,848,58,850,77,862,65,876,56,892,49,909,44,926,41,943,39,936,14,930,-8,923,-25,915,-39,906,-51,894,-60,880,-67,863,-72,844,-76,820,-79,792,-81,760,-83,745,-84,729,-84,712,-84,694,-85,676,-85,658,-85,639,-85,622,-85,604,-84,587,-83,572,-83,559,-82,530,-80,505,-77,484,-74,468,-71,454,-67,442,-61,434,-54,428,-47,424,-38,422,-27,420,-15,420,-1,420,50,380,50,344,50,312,50,284,50,258,50,235,49,214,48,195,48,177,47,160,46,144,46,128,45,129,53,130,63,130,76,131,89,131,102,131,115,131,278,131,291,131,304,130,318,130,330,129,340,128,348,145,347,163,346,181,346,201,345,223,345,246,344,273,343,303,343,336,343,372,343,414,343,461,343,507,343,549,343,586,343,619,343,649,343,676,344,699,345,721,345,740,346,759,346,776,347,793,348,792,341,791,331,790,318,790,305,790,291,790,278,790,115,790,102,790,89,790,76,791,64,792,54,793,45,777,46,761,46,744,47,726,48,706,48,684,49,659,50,633,50,604,50,571,50,536,50,496,50],[420,285,204,285,204,223,420,223],[496,223,716,223,716,285,496,285],[780,386,764,387,747,388,728,389,708,390,688,390,666,390,646,390,626,390,605,389,585,388,568,387,552,386,552,448,568,447,586,446,606,446,626,445,646,445,666,445,708,445,746,446,780,448],[396,386,380,387,363,388,344,389,324,390,304,390,282,390,262,390,242,390,221,389,201,388,184,387,168,386,168,448,184,447,202,446,222,446,242,445,262,445,282,445,324,445,362,446,396,448],[396,483,380,484,364,485,346,486,328,487,309,487,288,487,269,487,249,487,229,486,210,485,193,484,179,483,179,545,193,544,210,543,229,542,249,542,269,542,288,542,328,542,364,543,396,545],[768,483,752,484,736,485,718,486,700,487,681,487,660,487,641,487,621,487,601,486,582,485,565,484,551,483,551,545,565,544,582,543,601,542,621,542,641,542,660,542,700,542,736,543,768,545],[436,692,367,691,303,690,245,690,192,688,145,686,102,684,102,760,149,757,202,755,261,754,326,753,398,752,477,752,556,752,628,753,693,754,752,755,805,757,852,760,852,684,809,686,760,688,706,690,646,691,580,692,508,692,508,646,560,646,608,646,650,646,689,647,724,647,756,648,785,648,811,648,834,649,855,650,875,651,893,652,893,475,816,475,816,588,508,588,508,504,508,478,508,455,508,434,509,413,510,392,511,369,432,369,433,393,434,415,435,436,436,457,436,480,436,504,436,588,135,588,135,474,57,474,57,652,75,651,94,650,115,649,138,648,164,648,192,648,224,647,258,647,296,646,338,646,385,646,436,646]],[[478,271,215,271,215,209,478,209],[477,603,213,603,213,549,477,549],[557,493,530,495,501,497,470,498,434,499,393,500,346,500,298,500,257,499,221,498,190,497,161,495,134,493,136,516,137,538,138,559,139,580,139,603,139,628,139,653,138,678,138,703,136,727,135,748,134,766,147,765,159,764,172,762,185,762,200,761,216,760,233,759,251,759,272,758,294,758,319,758,346,758,370,758,393,758,414,758,433,759,452,759,470,760,486,761,501,762,516,762,530,764,544,765,557,766,555,747,554,726,552,702,552,676,551,652,551,628,551,602,552,578,552,556,554,535,555,514,557,493],[477,705,213,705,213,653,477,653],[243,92,250,90,254,87,255,83,253,79,247,75,239,71,235,70,231,68,228,66,225,64,221,61,216,58,212,55,207,51,201,46,195,40,187,33,179,25,172,18,165,11,159,6,153,0,148,-6,142,-11,138,-16,133,-22,128,-27,122,-33,117,-39,112,-45,104,-36,94,-27,84,-19,72,-12,59,-5,46,0,60,7,72,15,84,24,96,32,107,41,118,52,129,62,139,74,149,86,159,100,170,115,181,132,188,124,198,116,208,108,220,101,232,96,243,92],[506,-10,497,10,488,28,478,45,466,61,454,76,439,91,499,128,512,110,524,94,536,78,548,62,560,46,572,29],[939,205,947,200,951,196,953,192,951,189,947,185,939,181,937,180,935,179,932,177,929,175,925,171,921,166,916,161,910,154,902,146,894,136,884,125,872,112,846,83,821,57,799,34,778,13,757,-7,736,-25,715,-42,693,-58,671,-74,647,-89,621,-105,592,-122,579,-98,558,-78,529,-62,608,-20,678,28,738,81,790,138,833,196,866,256,879,245,891,236,902,228,914,220,926,212,939,205],[386,-23,386,-36,384,-47,382,-57,378,-66,373,-74,365,-81,355,-87,342,-93,326,-98,308,-103,285,-107,259,-111,258,-98,255,-84,251,-71,245,-57,236,-42,225,-26,242,-29,257,-31,269,-32,279,-31,288,-30,296,-28,301,-24,305,-19,308,-14,310,-6,312,2,312,12,312,156,277,156,244,155,212,154,183,153,157,152,136,150,137,164,138,178,139,192,140,207,140,223,140,240,140,256,140,272,139,289,138,305,137,319,136,330,163,328,191,327,223,326,259,325,300,324,347,324,395,324,436,325,472,326,502,327,531,328,558,330,557,318,556,304,554,288,554,272,553,256,553,240,553,222,553,206,554,192,555,178,556,164,558,150,538,151,513,152,484,154,452,154,420,155,386,156],[903,466,912,462,917,458,918,454,915,451,910,447,902,444,896,441,887,434,876,424,863,411,852,397,840,382,833,372,822,360,808,346,793,330,776,313,758,296,740,279,721,262,702,244,684,229,667,215,652,203,643,214,633,223,622,232,611,239,599,246,584,253,651,301,707,348,752,396,786,442,810,484,825,524,833,515,843,504,858,493,873,482,888,473,903,466],[864,722,860,719,853,713,844,704,833,692,820,676,806,656,795,641,783,625,770,608,757,592,744,576,730,560,716,544,702,529,688,514,675,501,663,488,651,477,638,486,626,493,614,500,601,505,587,510,571,515,593,531,615,550,637,572,658,594,677,618,696,643,713,668,729,694,742,720,754,746,764,771,772,795,787,784,804,774,822,764,838,755,853,748,864,744,873,741,878,737,880,732,877,728,872,725,864,722],[310,427,307,436,303,445,300,454,296,462,292,469,289,477,384,487,385,479,387,469,389,460,391,449,394,438,397,427,444,428,487,429,526,430,561,432,593,434,624,436,624,364,607,365,590,366,574,368,558,368,540,369,520,370,499,371,475,371,448,372,418,373,383,373,344,373,284,373,230,373,182,372,139,370,100,367,64,364,64,436,97,434,132,432,170,430,212,429,258,428,310,427]],[[259,440,285,402,305,367,321,333,332,300,339,268,341,235,337,195,325,162,306,136,279,116,243,102,199,94,198,111,197,127,194,143,189,158,182,174,174,189,201,188,223,190,240,194,252,205,260,222,264,248,263,280,257,312,246,344,230,376,211,406,189,435,254,683,148,683,148,-89,65,-89,66,-67,66,-47,67,-27,68,-8,68,11,69,30,70,48,70,66,70,85,70,104,70,124,70,144,70,660,70,679,70,699,70,718,69,736,68,751,67,762,87,761,107,760,128,758,151,758,179,757,211,757,243,757,271,757,295,758,316,759,336,760,356,762],[799,438,788,439,776,440,763,442,749,442,733,443,717,444,700,444,683,444,664,444,646,445,628,445,609,445,572,445,536,445,500,444,469,443,441,441,419,438,419,523,442,520,469,518,501,516,536,516,572,515,609,515,628,515,646,515,664,516,683,516,700,516,717,517,733,518,749,519,763,520,776,521,788,522,799,523],[485,282,467,281,449,281,431,280,412,279,390,277,365,275,365,362,384,361,401,360,418,358,434,358,450,357,468,356,487,355,508,355,531,355,557,355,587,355,621,355,655,355,684,355,710,355,731,355,751,355,770,356,786,357,802,358,816,358,832,360,848,361,867,362,867,275,850,277,834,278,820,279,808,280,795,280,784,281,772,282,760,282,748,282,735,282,721,282,706,282,706,53,707,39,711,28,717,22,727,18,744,16,767,16,780,17,792,18,802,20,810,24,818,29,824,36,830,45,836,57,840,71,845,88,850,108,855,132,867,121,880,110,894,102,908,94,922,88,934,84,926,55,918,30,910,8,901,-9,890,-24,878,-36,864,-45,849,-52,832,-57,812,-60,790,-61,765,-62,736,-62,712,-61,692,-59,675,-56,662,-53,651,-48,643,-41,637,-33,633,-24,631,-13,629,0,629,15,629,282,563,282,560,231,554,185,546,144,534,107,518,74,500,44,478,18,453,-6,425,-26,393,-45,358,-61,320,-76,313,-64,304,-52,294,-40,283,-28,270,-16,255,-4,293,8,327,22,358,36,385,52,409,70,429,91,446,114,460,141,470,170,478,203,483,240,485,282],[579,697,574,715,568,733,562,752,555,771,549,787,543,801,636,819,640,803,645,785,652,763,660,740,668,718,676,697,708,697,736,697,760,698,780,698,798,698,814,699,827,700,839,700,850,700,860,701,871,702,883,703,883,538,802,538,802,628,442,628,442,539,361,539,361,703,373,702,384,701,396,700,407,700,420,700,435,699,451,698,470,698,492,698,516,697,545,697,579,697]]];
function kit(ctx){
 const {T,V,root:g,scene,pi,tau,limit,mix,random,white,metal,walnut,red,gold,add,geos,B,R,C,P,O,rod,group,light,setup,matter,bright,canvas,tex,mapped,art,crop,timber,alloy,fabric,grad,glass,flatfx,shadow,glow,letters,tile,exhibit,restrict,solid,portalSet,high,toggle,positions,animate,fresh,renew,defer,pass,note,chapter,mode,mobile,here}=ctx;
 const pine=timber(0x724b31),sand=timber(0xd2aa72),ruby=timber(0x72231f,'vertical'),dark=timber(0x513326),oak=timber(0x885c3f),panel=timber(0x204237,'vertical'),linen=timber(0xece0c7,'stucco'),beam=timber(0x503321),green=0x214c42,
 shine=bright(0xffefbc),copper=bright(0xfdbb66),steel=0x282322;
 // The building's five glyphs, outlined for the model so the roof sign and
 // floor installation are readable from the side on any platform.
 function glyph(t,i,x,y,z,width,height,depth,coat,ry=0){
  const name='sign'+i;
  if(!geos[name]){
    const path=new T.ShapePath();
    for(let a of cinemaLetters[i]){
     path.moveTo(a[0]*.001,a[1]*.001);
     for(let j=2;j<a.length;j+=2)path.lineTo(a[j]*.001,a[j+1]*.001);
     path.currentPath.closePath()
    }
    const geo=new T.ExtrudeGeometry(path.toShapes(),{depth:.091,bevelEnabled:true,bevelSegments:1,bevelSize:.0038,bevelThickness:.0044,curveSegments:3});
    geo.center();geo.computeBoundingBox();const s=geo.boundingBox.getSize(new V());
    geo.scale(1/s.x,1/s.y,1/s.z);
    geo.setAttribute('archUv',new T.BufferAttribute(new Float32Array(geo.attributes.position.count*2),2));
    geos[name]=geo
  }
  add(t,geos[name],coat,x,y,z,width,height,depth,0,ry)
 }
 // Leaf sprays face several directions; trunks and branches are modelled in
 // metres. Both layers can be viewed from above and from the lobby floor.
 function botany(){
  const bark=fabric(0x71604b,'stone',true,.87),branch=0x786045;
  let leaves=[];
  for(let j=0;j<4;j++){
   let t=canvas('leaf-spray'+j,512,512,(q,w,h)=>{
    let seed=16941+3797*j,rnd=()=>((seed=seed*16807%2147483647)/2147483647);
    const leaf=(x,y,len,rot)=>{
     q.save();q.translate(x,y);q.rotate(rot);
     let width=len*(.187+.087*rnd());
     let grd=q.createLinearGradient(-width,0,width,0);
     let t=rnd();
     grd.addColorStop(0,t<.5?'#778943':'#71864b');
     grd.addColorStop(.48,t<.42?'#7a8e4a':'#9aa860');
     grd.addColorStop(.52,t<.59?'#415129':'#777c3e');
     grd.addColorStop(1,t<.28?'#586535':'#8d9a51');
     q.beginPath();q.moveTo(0,0);q.bezierCurveTo(-width,-len*.13,-width*1.54,-len*.44,.014*len,-len);
     q.bezierCurveTo(width*.73,-len*.61,width*1.55,-len*.242,0,0);q.fillStyle=grd;q.fill();
     q.strokeStyle='#b2b979';q.lineWidth=1.35;q.beginPath();q.moveTo(0,0);q.lineTo(.52,-len*.814);q.stroke();
     q.restore()
    };
    q.lineCap='round';q.strokeStyle='#7a6c43';
    const twig=(x,y,l,a,h)=>{
     let u=x+Math.sin(a)*l,v=y-Math.cos(a)*l;
     q.lineWidth=h?4.3:2.4;q.beginPath();q.moveTo(x,y);q.lineTo(u,v);q.stroke();
     if(!h){leaf(u,v,65+42*rnd(),a+rnd()*.47-.225)}
     for(let i=0;i<(h?6:5);i++){
       let t=.215+.15*i,j=i%2===0?1:-1;
       if(h)twig(x+(u-x)*t,y+(v-y)*t,91+rnd()*62,a+j*(.913+rnd()*.61),0);
       else leaf(x+(u-x)*t,y+(v-y)*t,54+31*rnd(),a+j*(.71+rnd()*.75))
     }
    };
    twig(266,474,314,rnd()*.24-.12,1);twig(260,251,118,rnd()*.41-.21,0)
   });
   leaves.push(mapped(t,[0x89988b,0xbed3ad,0xe1dfa5,0xfbf2c8][j],false,{alphaTest:.45,side:T.DoubleSide,depthWrite:true}))
  }
  const spray=(t,x,y,z,diam,angle,lean,light)=>{
   P(t,x,y,z,diam,diam*(.761+.328*random()),leaves[light],angle,lean,random()*1.3-.65)
  };
  function tree(t,x,y,z,h,width,outside=false){
   const R=width*.5,d=outside?.235:.071;
   const roots=[x,y,z],at=(s)=>[x+R*(.082*Math.sin(4*s)-.062*s),y+h*s,z+R*s*.12];
   for(let i=0;i<4;i++)rod(t,at(i*.198),at((i+1)*.198),d*(1-i*.174),bark,.072,true);
   for(let k=0;k<6;k++){
    const a=k*tau/6,sx=Math.sin(a),sz=Math.cos(a);
    rod(t,at(.052),[x+sx*d*1.74,y+.013,z+sz*d*1.75],d*.45,bark,d*.45,true)
   }
   const level=outside?13:9;
   for(let i=0;i<level;i++){
    const a=i*2.4+random()*.315,length=R*(.61+.34*random())*(1-.049*Math.max(0,i-level*.69));
    const u=.39+i*.382/level,s=at(u),tip=[x+Math.sin(a)*length,y+h*(u+.19+.067*random()),z+Math.cos(a)*length];
    const crotch=[mix(s[0],tip[0],.57),mix(s[1],tip[1],.71),mix(s[2],tip[2],.55)];
    rod(t,s,crotch,d*.422,bark,.036,true);rod(t,crotch,tip,d*.19,branch,.02,true);
    for(let k=0;k<(outside?7:6);k++){
      const v=a+k*2.418+random()*.265,r=(.066+.3*random())*R;
      let xx=tip[0]+r*Math.sin(v),yy=tip[1]+R*(.176*random()-.083),zz=tip[2]+r*Math.cos(v);
      if(k%3===0)rod(t,crotch,[xx,yy,zz],outside?.019:.012,branch,.016,true);
      const q=(outside?.74:.622)*R*(.74+.6*random()),tone=limit((i/level*2+random()*2)|0,0,3);
      spray(t,xx,yy,zz,q,v,.15+1.09*random(),tone);
      if(!outside||k%2===1)spray(t,xx,yy,zz,q*.82,v+1.67,-1.24*random(),tone);
      if(!outside)spray(t,xx,yy+.035,zz,q*1.093,v+3.02,1.34,tone)
    }
   }
  }
  function fern(t,x,y,z,r){
   for(let j=0;j<11;j++){
    const a=j*2.4,h=r*(.58+random()*.32);
    spray(t,x+Math.sin(a)*r*.217,y+h*.262,z+Math.cos(a)*r*.217,h,a,.49+random()*.87,j%4)
   }
  }
  return {tree,fern}
 }
 function desk(t,x,y,z,w,d,top=oak,foot=steel){
  B(t,x,y-.046,z,w,.09,d,top);
  for(let i of [-1,1])for(let j of [-1,1])B(t,x+i*(w/2-.075),y/2-.04,z+j*(d/2-.07),.046,y-.08,.045,foot);
  shadow(t,x,z,w*1.6,d*1.7)
 }
 function chair(t,x,y,z,ry=0,col=red,wide=.54,soft=false){
  const seat=typeof col==='number'?fabric(col,'plush'):col;
  const cozy=soft&&wide>.65;
  let trim=cozy?dark:soft?oak:alloy(0x403732,.35,.61);
  const cushion=soft&&!cozy?fabric(0xd7c9ae,'linen'):seat;
  const pt=(a,b,c)=>[x+Math.cos(ry)*a+Math.sin(ry)*c,y+b,z-Math.sin(ry)*a+Math.cos(ry)*c];
  let depth=cozy?.63:.456,H=cozy?.414:.449,gauge=cozy?.062:.026,heel=depth*.421;
  R(t,...pt(0,H-.048,0),wide,cozy?.142:.09,depth,cozy?.057:.035,cushion,ry);
  R(t,...pt(0,H-.124,0),wide-.041,.062,depth-.018,.023,trim,ry);
  if(cozy){
   R(t,...pt(0,.668,heel),wide-.049,.505,.139,.057,seat,ry,-.095,.045);
   R(t,...pt(0,.639,heel-.063),wide-.16,.422,.116,.048,seat,ry,-.135,.025)
  }else{
   const width=wide-.026;
   R(t,...pt(0,.71,heel+.026),width,.416,.055,.024,soft?oak:cushion,ry,-.115,.056);
   R(t,...pt(0,.712,heel-.003),width-.028,.379,.044,.021,cushion,ry,-.115,.056)
  }
  for(let i of [-1,1]){
   const offset=(wide-.074)*.5;
   for(let j of [-1,1]){
    let a=pt(i*offset,j>0?(cozy?.674:.739):H-.081,j*heel+.017),b=pt(i*(offset+.022),.024,j*(heel+.036));
    rod(t,a,b,gauge,trim,gauge,!cozy);
    C(t,b[0],y+.016,b[2],gauge+.007,.028,metal);
    if(j>0&&!cozy)C(t,a[0],a[1]-.012,a[2],.031,.026,gold)
   }
   if(soft){
    R(t,...pt(i*(wide*.5-.012),.637,-.007),cozy?.062:.034,cozy?.058:.046,depth-.012,.015,trim,ry,.025);
    rod(t,pt(i*offset,H-.111,-heel),pt(i*(wide*.5-.012),.62,-heel),cozy?.046:.031,trim,cozy?.042:.027,!cozy)
   }else rod(t,pt(i*offset,.334,-heel),pt(i*offset,.334,heel),.026,trim,.026,true)
  }
  shadow(t,x,z,wide*1.94,depth*1.92,y+.011,.44)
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
 // Scuffed sheet metal is shared by the film archive, shelf and waiting room.
 // Raised rims and a different label on each face are read at arm's length.
 function reelAtlas(){
   return canvas('can-atlas',1536,1536,(q,w,h)=>{
    let seed=89341,r=()=>((seed=(seed*16807)%2147483647)/2147483647);
    const tones=['#77614d','#3d3839','#756348','#383838','#654139','#8a7a61','#644032','#333332','#505354','#786f60','#665144','#442c27','#686357','#413c36','#57504b','#893529'];
    for(let j=0;j<16;j++){
     q.save();q.translate(192+384*(j%4),192+384*(j>>2));q.rotate(2.1*r()-.921);
     q.fillStyle=tones[j];q.fillRect(-269,-269,538,538);
     const ring=(a,width,c)=>{q.strokeStyle=c;q.lineWidth=width;q.beginPath();q.arc(0,0,a,0,tau);q.stroke()};
     let light=q.createLinearGradient(72,-135,-60,168);
     for(let [x,c]of [[0,'#e1d3ba33'],[.34,'#dec3ae0b'],[1,'#0e020270']])light.addColorStop(x,c);
     q.fillStyle=light;q.fillRect(-260,-260,520,520);
     for(const rad of [176,170,147,144,141,64,60,56]){
      ring(rad,2.5,'#160c0654');ring(rad-2,1.5,'#fff1d054')
     }
     for(let t=0;t<300;t++){
      let x=r()*tau,z=r()*181;q.lineWidth=.6+1.21*r();q.beginPath();q.arc(0,0,z,x,x+r()*.212);
      q.strokeStyle=t%2?'#fbf0ce1d':'#1f181129';q.stroke()
     }
     if(j%6===0){
      for(let k=0;k<6;k++){
       q.rotate(tau/6);q.fillStyle='#171416';q.beginPath();q.arc(0,102,28,0,tau);q.fill();
       q.strokeStyle='#c9b89f';q.lineWidth=2;q.stroke()
      }
      ring(15,7,'#1f1917');ring(11,3,'#bea48c')
     }else{
      const yy=r()*65-43;
      q.fillStyle=['#d9c8a2','#c3b290','#ffc081','#9d3528','#ccc6b7'][j%5];q.fillRect(-103,yy-32,206,62);
      q.fillStyle=j%5===3?'#edd5b1':'#473932';
      q.font='bold 22px "Songti SC",SimSun,serif';q.fillText('胶 片',-92,yy-6);
      q.font='19px Arial';q.fillText('35 mm',26,yy-6);q.fillRect(-93,yy+1,185,1.4);
      for(let k=0;k<19;k++)q.fillRect(-91+k*9,yy+10,3+r()*6,1.6+r()*4);
      q.fillStyle='#ad281f';q.fillRect(-103,yy-34,8,66);q.fillRect(-103,yy+28,206,3);
      if(j%3===0){q.fillStyle='#b9a070';q.fillRect(-53,-120,113,23)}
     }
     q.restore()
    }
   })
 }
 function cans(t,x,z,w,h,ry=0,floor=0,full=true){
  const layer=group(t,x,floor,z,ry),cols=Math.max(2,Math.floor(w/.416)),rows=Math.max(2,Math.floor(h/.428)),boxw=w/cols,dy=h/rows;
  const edge=alloy(0x5d3d2c,.38,.56),rim=alloy(0x867260,.355,.68),black=alloy(0x302924,.57,.5);
  B(layer,0,h/2,0,w,h,.112,dark);
  B(layer,0,h/2,.063,w-.057,h-.052,.022,full?0x725440:0x946a44);
  let faces=[],coords=[],tri=[],id=0;
  for(let j=0;j<=rows;j++){
    B(layer,0,j*dy,.14,w,.026,.28,edge);
    B(layer,0,j*dy,.279,w,.019,.009,black);
    if(j>0){
     B(layer,0,j*dy-.018,.152,w-.04,.007,.032,copper);
     const wash=grad('metalShelf',[[0,'#fff1cf'],[.38,'#ffcd7e47'],[1,'#ffeab500']],'linear');
     P(layer,0,j*dy-.146,.078,w-.046,.25,mapped(wash,0xffb76b,true,{transparent:true,opacity:.56,blending:T.AdditiveBlending,depthWrite:false}))
    }
  }
  for(let i=0;i<=cols;i++){
   const a=(i-cols/2)*boxw;B(layer,a,h/2,.135,.021,h,.266,edge);
   if(i===cols)break;
   for(let j=0;j<rows;j++){
     let yy=dy*(j+.481),xx=a+boxw*.5,r=Math.min(dy,boxw)*(.767+.096*random()),zz=.203+.023*random();
     const slot=Math.floor(random()*16),turn=.54*random()-.27;
     C(layer,xx,yy,zz-.037,r,.117,black,pi/2);
     C(layer,xx,yy,zz+.018,r*1.018,.016,rim,pi/2);
     const addPoint=(u,v)=>{faces.push(xx+u*r*.494,yy+v*r*.494,zz+.028);coords.push((slot%4+.5+u*.464)/4,1-(Math.floor(slot/4)+.5-v*.464)/4)};
     addPoint(0,0);const m=full?20:14;
     for(let t=0;t<m;t++){
      const angle=tau*t/m+turn;addPoint(Math.cos(angle),Math.sin(angle));tri.push(id,id+1+t,id+1+(t+1)%m)
     }id+=m+1;
     if(full&&i%3===0){
      B(layer,xx,.027+j*dy,.252,boxw*.43,.033,.026,0xb5986d)
     }
   }
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(faces,3));geo.setAttribute('uv',new T.Float32BufferAttribute(coords,2));
  geo.setIndex(tri);geo.computeVertexNormals();
  const mat=mapped(reelAtlas(),0xfef0de,false,{side:T.FrontSide});
  const lids=new T.Mesh(geo,mat);lids.receiveShadow=true;layer.add(lids)
 }
 function arch(t,x,z,ry,w=1.6,h=2.81){
   const p=group(t,x,0,z,ry),a=w/2;
   for(let s of [-1,1]){
    B(p,s*(a+.10),h/2,0,.22,h,.21,panel);
    B(p,s*(a+.01),(h-a)*.5,.11,.044,h-a,.039,gold)
   }
   B(p,0,h+.26,0,w+.46,.58,.22,panel);
   B(p,0,h+.25,.112,w-.087,.454,.035,timber(0xae8564,'oak'));
   for(let j of [-1,1]){
    B(p,0,h+.25+j*.216,.137,w-.104,.009,.019,gold);
    B(p,j*(a+.187),h*.593,.109,.031,h*1.176,.038,green)
   }
   for(let i=0;i<32;i++){
    let t=pi*i/32,u=pi*(i+1)/32,b=h-a+.01;
    let x1=Math.cos(t)*a,y1=b+Math.sin(t)*a,x2=Math.cos(u)*a,y2=b+Math.sin(u)*a;
    B(p,(x1+x2)*.5,(Math.min(y1,y2)+h)*.5-.017,0,x1-x2+.003,Math.max(.01,h-Math.min(y1,y2)),.185,panel);
    rod(p,[x1,y1,.106],[x2,y2,.106],.038,gold)
   }
   letters(p,'检 票',0,h+.228,.138,.993,.304,'#471e12',null,0,'serif',.81);
   for(let j of [-1,1])B(p,j*(a+.11),.20,.12,.26,.4,.042,pine)
 }
 function opening(t,x,z,width,height,ry=0,base=.84,sill=true){
  let g=group(t,x,base,z,ry),hh=height/2;
  const pane=canvas('clear-day',512,896,(q,w,h)=>{
   const sky=q.createLinearGradient(0,0,0,h);
   for(let [y,c]of [[0,'#d8e5f5'],[.39,'#fffdfa'],[.66,'#eee8dc'],[1,'#cec9b6']])sky.addColorStop(y,c);
   q.fillStyle=sky;q.fillRect(0,0,w,h);
   let k=1120,r=()=>((k=k*16807%2147483647)/2147483647);
   q.fillStyle='#b8b6ab5c';q.beginPath();q.moveTo(-8,h*.676);q.lineTo(w*.33,h*.562);q.lineTo(w+.1,h*.782);q.lineTo(w,h);q.lineTo(0,h);q.fill();
   for(let i=0;i<880;i++){
    const a=i*2.41,rad=r()*.52,x=w*(1+rad*Math.sin(a)),y=h*(.51+rad*.61*Math.cos(a));
    q.fillStyle=i%4?'#aaad8843':'#f2f4b336';q.beginPath();q.ellipse(x,y,6+17*r(),4+14*r(),r()*3,0,tau);q.fill()
   }
   q.fillStyle='#fbfbf02d';q.fillRect(0,0,w,h)
  });
  B(g,0,hh,-.086,width+.18,height+.18,.18,dark);
  P(g,0,hh,.018,width,height,mapped(pane,0xfffefa));
  for(let i of [-1,0,1])B(g,i*width/2,hh,.059,.048,height,.079,dark);
  for(let j of [-1,0,1])B(g,0,hh+height*.298*j,.057,width,.034,.076,dark);
  for(let s of [-1,1]){
    B(g,0,hh+s*height*.5,.061,width+.116,.086,.111,oak);
    B(g,s*(width*.5+.055),hh,.024,.052,height+.142,.189,linen)
  }
  if(sill)B(g,0,-.045,.082,width+.30,.084,.26,dark)
 }
 function sunlight(t,x,y,z,width,depth,ry=0){
  const bars=canvas('window-light',256,384,(q,w,h)=>{
   const fade=q.createLinearGradient(0,0,0,h);
   fade.addColorStop(0,'rgba(254,250,231,.93)');fade.addColorStop(.46,'rgba(255,241,211,.79)');fade.addColorStop(1,'rgba(255,222,165,.23)');
   q.fillStyle=fade;
   for(let i=0;i<2;i++)for(let j=0;j<4;j++)q.fillRect(i*128+5,96*j+3,118,89);
   q.fillStyle='rgba(247,243,226,.04)';
   q.fillRect(0,0,w,h)
  });
  let mat=mapped(bars,0xffdc94,true,{transparent:true,opacity:.37,blending:T.AdditiveBlending,depthWrite:false});
  mat.userData.layer=3;
  P(t,x,y,z,width,depth,mat,0,-pi/2,ry)
 }
 // Swept cornice around the light well. The rounded return has a masonry
 // backing, brushed edge, timber handrail and short brass stanchions.
 function rim(g,y,z,hx,hz,r,coat,dy,d,feet=false){
   const pts=[];
   for(let i=0;i<4;i++){
    const ax=i===0||i===3?1:-1,ay=i<2?1:-1;
    for(let j=0;j<=12;j++){
     let a=pi*.5*(i+j/12);pts.push([(hx-r)*ax+r*Math.cos(a),(hz-r)*ay+r*Math.sin(a)])
    }
   }
   for(let i=0;i<pts.length;i++){
    const [x0,z0]=pts[i],[x1,z1]=pts[(i+1)%pts.length],length=Math.hypot(x1-x0,z1-z0);
    let rot=-Math.atan2(z1-z0,x1-x0),extra=length<1?.011:.008;
    B(g,(x0+x1)*.5,y,z+(z1+z0)*.5,length+extra,dy,d,coat,0,rot);
    if(feet&&(i%13===6||length>1)){
     let n=Math.ceil(length/.812);
     for(let j=0;j<n;j++)C(g,mix(x0,x1,(j+.5)/n),y-.079,z+mix(z0,z1,(j+.5)/n),.037,.151,gold)
    }
   }
 }
 function frames(t,x,y,z,w,ry=0,k=0){
  const a=group(t,x,y,z,ry),end=w*.5;
  for(let i of [-1,1]){B(a,end*i,.925,0,.034,1.85,.045,ruby);B(a,end*i,.03,0,.095,.051,.51,metal)}
  for(let yy of [.58,1.77,1.835])B(a,0,yy,0,w,.042,.039,ruby);
  const image=['past','archive','oldhall'][k%3];exhibit(a,image,0,1.26,.005,w-.132,.75,0,0xb49463);
  B(a,0,.78,.161,w,.106,.39,oak,.205);
  B(a,0,.85,.17,w-.075,.012,.32,0xe0c79c,.205);
  for(let i of [-1,0,1])art(a,['archive','past','history'][Math.abs(i+k)%3],i*w*.283,.872,.173,w*.206,.201,0,0xe5dac0,-pi/2+.205);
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
 return {pine,sand,ruby,dark,oak,panel,linen,beam,green,shine,copper,steel,botany,glyph,desk,chair,trusses,film,cans,arch,opening,rim,sunlight,frames}
}

function front(ctx){
 const {T,V,root:g,scene,pi,tau,limit,mix,random,white,metal,walnut,red,gold,add,geos,B,R,C,P,O,rod,group,light,setup,matter,bright,canvas,tex,mapped,art,crop,timber,alloy,fabric,grad,glass,flatfx,shadow,glow,letters,tile,exhibit,restrict,solid,portalSet,high,toggle,positions,animate,fresh,renew,defer,pass,note,chapter,mode,mobile,here}=ctx;
 const {pine,sand,ruby,dark,oak,panel,linen,beam,green,shine,copper,steel,botany,glyph,desk,chair,trusses,film,cans,arch,opening,rim,sunlight}=kit(ctx);
 const now=group(g),future=group(g),daily=group(future),meet=group(future),street=group(g),foyer=group(g),store=group(future),focusables=[];
 const [base,sun]=setup(0xe7edff,0xb1a08e,1.73,0xffd3a2,1.15,[-6,11,9],[0,0,-1],17,true);
 scene.fog=new T.FogExp2(0x5a5760,.014);
 const skin=fabric(0xb4afa0,'stone'),plinth=timber(0xc7b8a3,'tile',4,1);
 // City horizon and the shallow threshold, seen from both street directions.
 const grove=botany();
 const skyTex=grad('dusk',[[0,'#16233d'],[.263,'#34547e'],[.39,'#758dbc'],[.479,'#e1d7cf'],[.54,'#e4c6af'],[.65,'#78695b'],[1,'#171d26']],'linear');
 const dome=new T.Mesh(new T.SphereGeometry(80,28,18),mapped(skyTex,0xffffff,true,{side:T.BackSide,fog:false}));scene.add(dome);
 tile(street,0,4.1,49,5.2,0x908b82,-.30,1.26);
 B(street,0,-.53,13.5,56,.28,14,fabric(0x434341,'tar'));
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
   for(let j=0;j<3;j++){
    const tx=i*(11.038+5.241*j),tz=5.66+(j%2)*10.26;
    grove.tree(street,tx,-.29,tz,6.327+1.411*random(),5.337+1.018*random(),true);
    shadow(street,tx,tz,6.244,4.814,-.288,.63)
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
 // Concentric quarter-round cheeks and the two step edges in entrance plan P-03.
 for(let [r,h] of [[1.64,-.15],[1.23,0]]){
   const a=new T.Shape(),q=5.02;
   a.moveTo(-q-r,.08);a.lineTo(-q-r,-.82);a.absarc(-q,-.82,r,pi,pi*1.5,false);
   a.lineTo(q,-.82-r);a.absarc(q,-.82,r,pi*1.5,pi*2,false);a.lineTo(q+r,.08);a.closePath();
   const e=new T.ExtrudeGeometry(a,{depth:.147,bevelEnabled:true,bevelSegments:2,bevelSize:.003,bevelThickness:.003,curveSegments:16});
   e.rotateX(-pi/2);
   add(g,e,plinth,0,h-.15,0,1,1,1)
 }
 flatfx(g,0,.005,1.56,18,3.69,0xffc478,.20,true);
 // Street survey study. Relative placement from the elevation photograph:
 // roof crest, five exposed-aggregate fins and the relief above the portico.
 const facadeStone=fabric(0xb8b0a3,'stone',false,4.67,.77),splitStone=fabric(0x736b61,'terrazzo',true,1.31,.84);
 B(g,0,7.02,-.213,18.25,6.151,.39,facadeStone);
 const seam=0x817a70;
 for(let j=0;j<=10;j++){
  let y=4.054+j*.595;B(g,0,y,-.013,18.182,.016,.011,seam);
  for(let k=-5;k<=5;k++){
   const x=1.61*k+(j%2===0?.683:-.096);
   B(g,x,y+.297,-.011,.012,.596,.015,seam)
  }
 }
 for(let a of [-1,1]){
   B(g,a*9.134,5,-.085,.212,10,.244,facadeStone);
   for(let j=0;j<5;j++){
    let x=a*[1.375,2.338,4.269,6.049,7.711][j],w=j<2?.585:.884,h=j<2?2.142:1.562,y=j<2?6.103:5.824;
    B(g,x,y,.014,w+.148,h+.165,.048,splitStone);
    B(g,x,y,.049,w+.078,h+.107,.041,dark);
    B(g,x,y,.075,w,h,.016,alloy(0x3c4854,.228,.413));
    for(let m=-1;m<=1;m++)B(g,x,y+h*.248*m,.099,w,.047,.056,metal);
    B(g,x,y-h*.5-.048,.099,w+.135,.082,.258,plinth)
   }
  }
 for(let j=-2;j<=2;j++){
   const x=j*1.348,h=5.595-(.113*Math.abs(j));
   B(g,x,4.119+h*.5,.19,.475,h,.445,splitStone);
   B(g,x,4.149+h,.19,.471,.046,.449,facadeStone);
   B(g,x+.229,4.087+h*.5,.366,.016,h,.052,0x5c584a)
 }
 B(g,0,10.087,-.07,18.4,.226,.345,0x9c9383);
 B(g,0,10.218,-.07,18.54,.126,.42,0xb7ae9d);
 const crest=alloy(0xb81915,.33,.34);
 crest.emissive.setHex(0x4b0604);crest.emissiveIntensity=.43;
 for(let j=0;j<5;j++){
  let x=(j-2)*1.193;glyph(g,j,x,10.764,.012,.879,.829,.123,crest);
  B(g,x,10.639,-.097,.031,.859,.031,steel)
 }
 for(let y of [10.346,10.994])B(g,0,y,-.124,6.117,.026,.033,steel);
 for(let i of [-1,1]){
   B(g,i*2.961,10.664,-.131,.032,.73,.031,steel);
   C(g,i*3.282,10.464,.026,.036,.393,steel);
   C(g,i*3.282,10.698,.057,.142,.207,metal,0,0,.233*i);
   C(g,i*3.258,10.798,.057,.124,.039,shine,0,0,.233*i);glow(g,i*3.25,10.807,.068,.94)
 }
 // Faceted, five-pointed steel crest in relief above the red cinema name.
 for(let j=0;j<10;j++){
  const shape=new T.BufferGeometry(),pt=v=>[Math.sin(v*pi/5)*(v%2?.294:.757),Math.cos(v*pi/5)*(v%2?.294:.757),0];
  shape.setFromPoints([new V(0,0,.224),new V(...pt(j+1)),new V(...pt(j))]);shape.computeVertexNormals();
  const face=new T.Mesh(shape,alloy(j%2?0xb62217:0x881313,.44,.238));
  face.position.set(0,11.724,-.041);face.castShadow=true;g.add(face)
 }
 B(g,0,11.348,-.138,.045,1.67,.037,steel);
 // Reference relief as a masked architectural photograph on two planes, set back
 // from the billowing banners. Its silhouette stays clear of the wall behind.
 const mask=(id,src,points)=>{
  const t=crop('facade',id,src,src[2]*678/(src[3]*463),'transparent',(q,im,w,h,step)=>{
    if(step==='before'){
     q.beginPath();
     for(let j=0;j<points.length;j+=2)q[j?'lineTo':'moveTo']((points[j]/678-src[0])/src[2]*w,(points[j+1]/463-src[1])/src[3]*h);
     q.closePath();q.clip()
    }
  },true);
  return t
 };
 const statue=mask('figure',[302/678,168/463,112/678,115/463],[306,282,310,272,323,266,326,255,327,222,311,223,319,202,329,191,340,184,344,178,348,171,354,173,359,182,368,184,372,192,379,190,384,197,411,183,411,190,389,204,390,217,393,225,383,228,391,263,399,268,403,282]);
 B(g,.23,4.221,.755,3.026,.196,1.142,splitStone);
 const sculpture=mapped(statue,0xf3e5d1,true,{transparent:false,alphaTest:.47});
 P(g,.263,5.822,1.009,3.352,3.423,sculpture);
 const flag=fabric(0xb7211e,'plush');flag.side=T.DoubleSide;flag.vertexColors=true;
 for(let k of [-1,1])for(let i=0;i<3;i++){
   const x=k*(3.135+1.425*i),height=2.553+(i-1)*.093;
   C(g,x,4.221+height/2,.841,.039,height,alloy(0x4c4a48,.46,.55));C(g,x,4.149,.841,.113,.12,steel);
   const cloth=new T.PlaneGeometry(1.278,1.304,23,11),a=cloth.attributes.position,colors=[];
   for(let j=0;j<a.count;j++){
     const u=a.getX(j)+.639,v=a.getY(j);
     const t=u*(5.34+i*.62)-v*(1.4+.67*i)+.72*i-.84*k;
     a.setXYZ(j,u*(.794+.047*i+.045*k),v-.164*u-.145*u*u-.096*Math.sin(u*3.088+i)*u,.248*u*Math.sin(t));
     const shade=1.26+.39*Math.sin(t)+.18*Math.cos(t*2.19)+.18*v;colors.push(shade,shade*.957,shade*.947)
   }
   cloth.computeVertexNormals();cloth.setAttribute('archUv',new T.BufferAttribute(new Float32Array(a.count*2),2));
   cloth.setAttribute('color',new T.Float32BufferAttribute(colors,3));
   let f=new T.Mesh(cloth,flag);f.position.set(x,3.544+height,.854);f.castShadow=true;f.receiveShadow=true;g.add(f)
 }
 for(let s of [-1,1]){
   const a=crop('facade','marquee'+s,s<0?[114/678,333/463,110/678,55/463]:[478/678,333/463,114/678,57/463],2);
   B(now,s*5.608,1.859,.022,3.539,1.78,.062,facadeStone);
   P(now,s*5.608,1.859,.065,3.515,1.757,mapped(a,0xddddd1,true))
 }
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
  const x=j*1.885,w=j?1.49:2.0,half=w/2;
  B(g,x,3.31,.026,w+.137,.504,.117,dark);B(g,x,3.305,.099,w-.117,.355,.036,bright(0xbc8e60));
  B(g,x,3.295,.119,.047,.444,.046,pine);
  for(let i of [-1,1]){
   B(g,x+i*half,1.533,.063,.086,3.063,.182,pine);
   const a=group(g,x+i*half,0,.084,i*1.565);
   B(a,-i*half/2,1.474,0,half-.066,2.94,.031,glass(.057));
   for(let t of [0,half])B(a,-i*t,1.489,0,.066,2.98,.086,dark);
   for(let y of [.134,.901,2.785])B(a,-i*half/2,y,0,half,.108,.092,pine);
   C(a,-i*(half-.098),1.326,.087,.032,.62,gold)
  }
  flatfx(g,x,.016,1.128,3.43,2.6,0xffbf73,.233,true)
 }


 // Six independent folded showcases and two integrated seats.
 // The original prints keep their aspect ratios. Each projection programme is a design preview.
 const papers=[
   ['history','开幕那天','1951','开幕时的门前合影','门前合影','01'],
   ['picture','门口见','1952','在开场前等一个人','门前合影','02'],
   ['past','旧时门脸','1956 — 1959','沿着雨篷，找一张海报','本周放映  /  门前旧影','03'],
   ['oldhall','散场以后','01','循着屋架找回银幕','本周放映  /  旧影厅','04'],
   ['archive','一千零六席','1963','楼上二百二十四席，楼下七百八十二席','座位登记','05'],
   ['roof','抬头看','06','木屋架从这里跨过去','修缮现场','06']
 ];
 const posters=papers.map(([name,title,date,text,caption,no])=>
   crop(name,'prints77-'+no,[0,0,1,1],1.303/2.668,'#f3e7cc',(q,im,w,h,step)=>{
    if(step!=='after')return;
    q.save();
    const ls=x=>x*w/1024, ys=y=>y*h/2097;
    q.fillStyle='#f3ecd9';q.fillRect(0,0,w,h);
    for(let i=0;i<12;i++){q.fillStyle='rgba(158,104,43,.04)';q.fillRect(ls(48+i*79),0,ls(30),h)}
    const rule=(x,y,u,v,c)=>{q.fillStyle=c;q.fillRect(ls(x),ys(y),ls(u),ys(v))};
    const word=(s,x,y,z,c,align='left',font='serif')=>{
      q.textAlign=align;q.textBaseline='middle';q.fillStyle=c;q.font='bold '+ls(z)+'px '+(font==='serif'?'"Songti SC","SimSun",serif':'Arial,sans-serif');q.fillText(s,ls(x),ys(y),ls(880))
    };
    const red='#9f2616',black='#221e17',gray='#6e553c';
    rule(0,0,1024,33,red);rule(54,208,916,6,black);
    word('蘇 北 電 影 院',56,124,64,black);word(no,956,126,73,red,'right','Arial');
    word(title,55,354,title.length>=5?157:184,black);
    rule(54,495,916,8,red);rule(54,513,916,3,red);
    let sc=Math.min(ls(903)/im.width,ys(1031)/im.height);
    let ww=im.width*sc,hh=im.height*sc,ax=(w-ww)/2,ay=ys(1053)-hh/2;
    q.fillStyle=black;q.fillRect(ax-5,ay-5,ww+10,hh+10);
    q.drawImage(im,ax,ay,ww,hh);
    for(let y of [568,1537])for(let x of [58,956])rule(x,y,10,25,red);
    word(text,512,1652,text.length>12?49:67,black,'center');
    rule(54,1741,916,4,black);word(date,55,1820,66,gray,'left','Arial');
    word('广陵路 316 号',953,1819,46,gray,'right');
    rule(0,1890,1024,207,red);word(caption,512,1986,66,'#fff3da','center');
    q.restore()
   }));

 for(let s of [-1,1]){
  const cx=5.55*s;
  const a=[.137,0,-.137];
  for(let j=-1;j<=1;j++){
    const x=cx+1.2*j,ang=a[1+j],v=group(future,x,0,.135-Math.abs(j)*.08,ang);
    v.scale.set(.813,.89,.595);v.position.y=.329;
    B(v,0,1.91,0,1.47,3.413,.205,ruby);
    B(v,0,1.954,.115,1.399,2.852,.069,0xbd9351);
    let k=s<0?j+1:j+4;
    art(v,posters[k],0,1.994,.153,1.303,2.668,0,0xffe8bf);
    for(let u of [-1,1]){B(v,u*.682,1.94,.221,.055,2.971,.179,oak);B(v,u*.683,1.94,.315,.015,2.901,.012,gold)}
    B(v,0,.602,.2,1.37,.033,.12,copper);B(v,0,3.414,.211,1.34,.033,.064,shine);
  }
  const bx=s*4.53;
  for(const side of [-1,1])B(future,bx+side*.46,.182,.665,.093,.37,.369,ruby);
  B(future,bx,.361,.665,1.2,.042,.371,copper);
  for(let j=-1;j<2;j++)R(future,bx,.405,.665+.136*j,1.20,.05,.127,.012,sand);
  shadow(future,bx,.637,1.47,.623);
  solid(bx,.665,1.2,.40,()=>future.visible);
  for(let j of [-1,1]){B(future,cx+j*1.835,1.853,.188,.155,3.661,.42,ruby);B(future,cx+j*1.835,1.934,.404,.02,3.44,.018,gold)}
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
 rim(foyer,4.024,-3.74,2.806,1.798,.387,linen,.205,.172);
 rim(foyer,3.917,-3.74,2.847,1.847,.426,linen,.038,.071);
 B(foyer,0,3.694,-.021,5.78,.282,.194,skin);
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
   if(s<0){
    B(now,x,1.97,-3.04,.233,3.94,1.93,linen);B(now,x,.784,-3.04,.261,1.565,1.945,panel);
    B(future,x,.511,-3.045,.221,1.02,1.925,panel);B(future,x,1.04,-3.045,.288,.047,1.951,pine);continue
   }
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
 B(foyer,-7.174,.997,-3.414,2.8,.104,.963,oak);B(foyer,-7.175,.501,-3.543,2.524,.988,.491,plinth);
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
 // One switchback with a long central flight between two quarter turns.
 // The step count is a modelling assumption. Printed cut planes govern the plan.
 const runStair=(holder,offset)=>{
   const unit=4.179/23;
   const block=(x,z,w,d,i)=>{
    const y=i*unit+offset;
    B(holder,x,y-.16,z,w,.316,d,dark);
    B(holder,x,y-.018,z,w+.006,.036,d+.006,oak);
   };
   for(let j=0;j<5;j++){
     const x=4.53+.324*(j+.5);
     block(x,-5.875,.324,1.39,1+j);
     B(holder,x-.156,offset+unit*(1+j)-.017,-5.875,.016,.028,1.383,gold);
     B(holder,x,offset+.5*unit*(1+j)-.009,-5.875,.326,unit*(j+1)-.046,1.345,dark);
     B(holder,x,offset+unit*(1+j)+.484,-5.203,.041,1.006,.05,green);
   }
   block(6.865,-5.875,1.43,1.39,6);
   for(let j=0;j<11;j++){
     const z=-5.18+(3.6/11)*(j+.5),y=offset+(7+j)*unit;
     block(6.865,z,1.43,3.6/11,7+j);
     B(holder,6.865,y-.025,z-.151,1.423,.025,.021,gold);
     B(holder,6.18,y+.472,z,.047,.965,.048,green);
   }
   block(6.865,-.865,1.43,1.43,18);
   for(let j=0;j<5;j++){
     const x=6.15-.334*(j+.5),y=offset+(j+19)*unit;
     block(x,-.865,.334,1.43,19+j);
     B(holder,x+.16,y-.021,-.865,.02,.027,1.424,gold);
     B(holder,x,y+.484,-1.552,.045,.979,.049,green)
   }
   rod(holder,[4.58,offset+1.105,-5.205],[6.16,offset+2.055,-5.205],.077,oak);
   rod(holder,[6.18,offset+2.152,-5.16],[6.18,offset+4.22,-1.585],.077,oak);
   rod(holder,[6.14,offset+4.39,-1.552],[4.47,offset+5.184,-1.552],.079,oak);
   B(holder,7.697,offset+3.73,-3.404,.2,7.46,6.61,linen);
   B(holder,6.13,offset+3.73,-6.678,3.331,7.46,.20,linen);
   B(holder,6.056,offset+1.91,-3.344,.193,3.826,3.504,linen);
   B(holder,6.056,offset+.755,-3.344,.208,1.51,3.504,panel);
   B(holder,5.129,offset+1.661,-5.083,2.048,3.32,.164,linen);
   B(holder,5.129,offset+.668,-5.083,2.048,1.34,.193,panel);
   for(const x of [5.395,6.794])B(holder,x,offset+1.093,-1.361,.096,2.2,.176,dark);
   B(holder,6.10,offset+1.094,-1.401,1.313,2.19,.067,oak);
   B(holder,6.10,offset+2.187,-1.398,1.527,.145,.149,dark);
   B(holder,6.593,offset+1.088,-1.309,.152,.055,.049,gold)
 };

 runStair(foyer,0);
 B(foyer,7.932,2.15,-9.564,2.096,4.3,5.34,linen);
 B(foyer,6.762,2.086,-9.441,.163,4.16,5.21,linen);
 for(let j=0;j<2;j++)exhibit(foyer,j?"picture":"oldflat",6.681,1.688,-11.131+1.51*j,1.08,.969,-pi/2,dark);
 // Public wayfinding is built into the floor. Clear width is a design target.
 for(let j of [-1,1]){
  for(let [x,z,a,b] of [[.044,-.188,.044,-3.32],[.044,-3.32,2.55,-3.32],[2.55,-3.32,2.55,-5.874],[2.55,-5.874,4.506,-5.874]]){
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
  let z=-2.135-j*2.25;
  table(daily,-2.03,z,false);table(meet,-2.03,-3.635+.75*j,true);
  solid(-2.03,z,1.8,.75,()=>daily.visible&&future.visible);
  for(let k of [-1,0,1]){
    art(meet,['past','history','picture'][k+1],-2.03+k*.466,.777,-3.635+.75*j,.343,.254,0,0xf3deb7,-pi/2);
    chair(meet,-2.03+k*.609,0,j===0?-4.375:-2.145,j===0?pi:0,dark,.45)
  }
 }

 // The protagonist rests a creased half-ticket on the glass, never in the historical display.
 const paper=canvas('story-ticket',800,476,(q,w,h)=>{
   let salt=43,random=()=>((salt=salt*16807%2147483647)/2147483647);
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
 solid(-2.03,-3.26,1.8,2.74,()=>meet.visible&&future.visible);
 // A freestanding display visible in published ground plan.
 B(now,0,.552,-4.01,1.674,1.093,1.607,0xe1d6bb);B(now,0,1.22,-4.01,1.674,.259,1.607,glass(.255));
 art(now,'past',0,1.112,-4.004,1.09,1.02,0,0xeec798,-pi/2);
 solid(0,-4.011,1.706,1.633,()=>now.visible);
 // 3.60 m by 2.40 m. Wall cabinet, one staffed counter, optional queue inside the zone.
 const dx=-1.16,dz=-11.42, shelves=group(store,0,0,.763);
 const brass=alloy(0xb28a51,.324,.693),porcelain=timber(0xf3e2c2,'tile'),con=timber(0x977356,'vertical');
 B(shelves,dx+1.2,.066,dz+.235,2.338,.132,.411,dark);
 B(shelves,dx+1.2,.621,dz+.046,2.40,1.048,.092,oak);
 B(shelves,dx+1.2,.645,dz+.092,2.324,.96,.053,dark);
 for(let a of [.037,.8,1.6,2.363]){
   B(shelves,dx+a,.614,dz+.267,.074,1.022,.426,con);
   B(shelves,dx+a,.603,dz+.481,.017,.977,.007,brass)
 }
 const pages=['history','picture','archive','oldflat','past','roof'];
 const jackets=[0xdec9a4,0xa6412d,0xb9a384,0xe4daca,0x6c6748,0x293836,0xebdfcb,0x674531,0xdfaf58];
 for(let j=0;j<3;j++){
  const y=.165+j*.327;
  B(shelves,dx+1.2,y-.023,dz+.275,2.361,.051,.408,sand);
  B(shelves,dx+1.2,y+.278,dz+.379,2.314,.012,.027,shine);
  flatfx(shelves,dx+1.2,y+.004,dz+.303,2.976,.534,0xffb765,.406,true);
  for(let k=0;k<3;k++){
    const left=dx+.115+k*.768;
    if(j===0||(j===1&&k===1)){
     for(let v=0;v<16;v++){
      const cover=jackets[(v+k*3+j)%jackets.length],h=.185+.073*random();
      const xx=left+v*.039+.028;
      B(shelves,xx,y+h*.5,dz+.324,.036,h,.208,cover);
      B(shelves,xx,y+h-.014,dz+.326,.029,.026,.19,porcelain);
      B(shelves,xx,y+.045,dz+.43,.019,.004,.004,brass);
      B(shelves,xx,y+h*.751,dz+.43,.017,.05,.005,pine)
     }
    }else{
     for(let v=0;v<3;v++){
        let ax=left+.117+v*.218,key=pages[(k*3+j+v)%6],hi=.246-.017*(v%2);
        B(shelves,ax,y+hi*.5,dz+.379,.193,hi,.051,0xe5d4b5,-.167);
        art(shelves,key,ax,y+hi*.525,dz+.409,.171,hi*.857,0,0xe9d9bf,-.167);
     }
     C(shelves,left+.317,y+.045,dz+.455,.012,.683,brass,0,0,pi/2)
    }
  }
 }
 R(shelves,dx+1.2,1.129,dz+.263,2.411,.063,.478,.01,sand);
 for(let i of [0,1]){
    const x=dx+.322+i*1.313;
    B(shelves,x,1.318,dz+.203,.277,.349,.036,oak,-.165);
    B(shelves,x,1.32,dz+.221,.264,.333,.011,0xe7dabf,-.165);
    art(shelves,i?'past':'picture',x,1.323,dz+.229,.232,.308,0,0xffecd8,-.165);
    for(let v=0;v<4;v++)B(shelves,x+.332+v*.008,1.177+v*.032,dz+.317,.271,.031,.237,jackets[(v+2*i)%6])
 }
 B(store,dx+3,.069,dz+1.026,1.121,.138,.498,dark);
 B(store,dx+3,.519,dz+1.025,1.20,.827,.55,con);R(store,dx+3,.961,dz+1.025,1.2,.062,.58,.016,porcelain);
 for(let j=-6;j<=6;j++)B(store,dx+3+j*.089,.54,dz+1.304,.078,.773,.015,con);
 B(store,dx+3,.923,dz+1.314,1.211,.013,.014,brass);
 R(store,dx+3,.699,dz+1.327,.522,.206,.031,.013,beam);
 letters(store,'文 创',dx+3,.694,dz+1.345,.483,.189,'#ffeccc',null);
 // Fixed point of sale. Keep the walk to the east stair clear.
 B(store,dx+3.142,1.007,dz+1.045,.271,.019,.193,metal);
 B(store,dx+3.142,1.092,dz+1.061,.047,.167,.043,metal);
 R(store,dx+3.142,1.189,dz+1.059,.332,.219,.039,.013,metal,0,-.207);
 R(store,dx+3.142,1.189,dz+1.079,.31,.192,.004,.005,alloy(0x101819,.175,.332),0,-.207);
 B(store,dx+2.671,1.011,dz+1.128,.189,.038,.223,pine);
 art(store,'past',dx+2.675,1.031,dz+1.115,.17,.172,0,0xf2d6b6,-pi/2);
 shadow(store,dx+1.92,dz+1.27,5.27,1.55);
 solid(dx+1.2,dz+1.025,2.4,.58,()=>store.visible&&future.visible);
 solid(dx+3,dz+1.025,1.2,.58,()=>store.visible&&future.visible);
 for(let i of [-1,1]){
  solid(i*5.955,0,6.34,.37);solid(i*3.29,.715,.884,.871);solid(i*5.55,.133,3.67,.393,()=>future.visible);
  solid(i*3.745,-3.04,.28,1.93);solid(i*3.488,-7.42,.62,.62);
  for(let j of [-1,1])solid(i*2.048+j*.972,-7.4,.22,.291)
 }
 for(let x of [-2.63,-1.14,-1,1,1.14,2.63])solid(x,Math.abs(x)===1?.574:.462,.106,Math.abs(x)===1?1.03:.798);
 solid(-7.074,-5.422,3.97,3.924);solid(-7.13,-3.435,2.822,1.046);
 solid(-4.84,-5.765,1.702,.72);solid(-6.888,-9.746,4.663,4.53);
 solid(-1.593,-11.916,6.346,.81);
 solid(7.98,-9.374,2.092,5.632);solid(6.14,-3.935,3.278,5.662);
 for(let s of [-1,1]){const a=group(street,s*9.276,0,-2.42,-s*pi/2);B(a,0,4.98,0,9,10.6,.163,0x706859);opening(a,2.697*s,0,1.844,1.373,0,5.14);B(a,0,1.86,.132,8.055,1.126,.129,0x53504a)}
 restrict(-8.46,-11.38,8.46,17.1);
 high((x,z)=>{
    if(z>6.52)return -.39;
    const r=Math.hypot(Math.max(0,Math.abs(x)-5.02),Math.max(0,z-.82));
    return z<0||r<=1.235?0:r<=1.646?-.15:-.3
 });
 portalSet((x,z)=>{if(chapter()===0&&z<-.57)return 1;if(chapter()===1&&z>1.25)return 0;if(chapter()===1&&x>3.655&&x<4.52&&z> -6.511&&z< -5.26)return 2});
 for(let [x,z,w,d] of [[-1.2,-11.362,8.9,1.13],[-7,-3.106,4.147,1.261],[-3.72,-3.029,1.45,3.762],[3.72,-3.029,1.45,3.762],[-5.146,-5.517,2.59,1.313],[4.77,-5.874,1.101,1.526]])shadow(foyer,x,z,w,d,.008,.43);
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
  bench:[-7.132,1.469,2.852,-4.726,1.535,.281,compact?84:67],door:[-.606,1.581,5.496,0,1.718,-4.437,compact?80:62],
  sign:[.002,1.57,9.58,0,7.782,0,compact?88:58],
  threshold:[-.15,1.63,1.805,0,1.626,-6.288,compact?86:72]
 }:{
  home:compact?[1.743,1.565,-.385,-3.854,1.816,-5.399,94]:[2.005,1.593,-.948,-2.086,2.492,-6.235,74],
  prop:[-1.92,1.524,-1.307,-1.991,1.012,-1.935,compact?50:34],
  table:[-.237,1.645,-1.647,-2.39,1.252,-2.895,compact?80:64],
  ticket:[-5.006,1.604,-1.486,-7.007,1.81,-3.733,compact?82:64],
  gates:[m==='now'?-1.454:-.611,1.61,-4.342,.277,1.826,-10.863,compact?85:70],
  shop:[-.359,1.623,-7.905,.617,1.08,-10.5,compact?95:81],
  stair:[1.186,1.577,-6.212,5.768,1.482,-5.228,compact?88:70],
  exit:[-.26,1.572,-5.6,0,1.55,.431,64]
 })
}


function upper(ctx){
 const {T,V,root:g,scene,pi,tau,limit,mix,random,white,metal,walnut,red,gold,add,geos,B,R,C,P,O,rod,group,light,setup,matter,bright,canvas,tex,mapped,art,crop,timber,alloy,fabric,grad,glass,flatfx,shadow,glow,letters,tile,exhibit,restrict,solid,portalSet,high,toggle,positions,animate,fresh,renew,defer,pass,note,chapter,mode,mobile,here}=ctx;
 const {pine,sand,ruby,dark,oak,panel,linen,beam,green,shine,copper,steel,botany,glyph,desk,chair,trusses,film,cans,arch,opening,rim,sunlight,frames}=kit(ctx);
 const now=group(g),future=group(g),gallery=group(g),base=group(g),wings=group(future),inset=group(future),stairs=group(g);
 const [ambient,sun]=setup(0xfff5df,0xb9a292,2.08,0xffe8b7,1.75,[-1,3.93,4.43],[0,0,-6.41],12,true);
 scene.background=new T.Color(0xffebcf);scene.fog=new T.FogExp2(0xb7aa95,.013);
 // South windows, continuous stair landing and the open well. No floor through the void.
 tile(base,-1.86,-.964,12.68,1.93,0xa79c8a);
 tile(base,0,-12.436,16.4,11.928,0xa69a8b);
 tile(base,-1.869,-5.956,12.662,1.031,0xa79c8a);
 tile(base,7.89,-3.236,.62,6.472,0xa79c8a);
 tile(base,-5.512,-3.686,5.37,3.56,0xab9f8d);
 tile(base,3.65,-2.89,1.66,1.955,0xab9f8d);
 tile(base,3.661,-4.64,1.651,1.64,0xab9f8d);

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
  sunlight(base,x+.391,.021,-1.931,1.179,2.588,.296);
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
   film(base,i*2.821,-.579,-3.69,3.485,.94,4,-i*pi/2);
   film(base,0,-.579,-3.69+i*1.753,5.642,.94,7,i===1?pi:0)
 }
 rim(base,.415,-3.69,2.823,1.747,.449,0x1c403a,.833,.178);
 rim(base,.851,-3.69,2.823,1.747,.449,alloy(0xaca69c,.398,.55),.072,.211);
 rim(base,.987,-3.69,2.823,1.747,.449,dark,.069,.092,true);
 rim(base,.052,-3.69,2.823,1.747,.449,metal,.098,.192);
 for(let x of [-1,1])for(let z of [-1,1]){
  B(base,x*2.652,-.005,-3.69+1.59*z,.394,.011,.389,0x454238)
 }
 const lowDesk=group(future,-2.03,-4.179,-3.51);light(base,-.984,-1.116,-5.172,0xffebcf,13.44,9.3,1.54);cans(base,-.53,-9.015,5.423,3.218,0,-4.18,false);
 for(let z of [-.875,1.375]){
  desk(lowDesk,0,.774,z,1.81,.736,oak,ruby);art(lowDesk,'past',0,.778,z,.856,.624,0,0xf2eacb,-pi/2)
 }
 B(now,0,-3.626,-4.011,1.674,1.093,1.607,0xe1d6bb);
 B(now,0,-2.901,-4.01,1.674,.259,1.607,glass(.215));
 art(now,'past',0,-3.053,-4.004,1.089,.972,0,0xfffbe3,-pi/2);
 solid(0,-3.69,5.873,3.777);
 // Existing cases are shown in the survey view only. Keep the proposed southern loop clear.
 for(let i=-3;i<=3;i++){
  let x=i*1.891;
  B(now,x,.461,-.266,1.75,.913,.53,dark);
  B(now,x,.967,-.308,1.751,.115,.628,glass(.244));
  for(let g of [-1,1])art(now,g===1?'past':'oldflat',x+g*.378,.931,-.364,.544,.329,0,0xe6dac4,-pi/2);
  if(i===-1||i===2){
    const k=group(now,x,1.024,-.296,pi);
    B(k,0,.192,0,.547,.391,.278,alloy(0x534f46));
    for(let u of [-1,1]){
     C(k,u*.204,.532,.045,.411,.093,0x2c2a29,pi/2);
     for(let j=0;j<6;j++)C(k,u*.204+.121*Math.cos(j*pi/3),.532+.121*Math.sin(j*pi/3),.096,.098,.024,0x151516,pi/2)
    }
    C(k,.356,.241,.019,.189,.218,metal,0,0,pi/2)
  }
 }
 solid(0,-.347,13.28,.704,()=>now.visible);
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
 // One switchback with a long central flight between two quarter turns.
 // The step count is a modelling assumption. Printed cut planes govern the plan.
 const runStair=(holder,offset)=>{
   const unit=4.179/23;
   const block=(x,z,w,d,i)=>{
    const y=i*unit+offset;
    B(holder,x,y-.16,z,w,.316,d,dark);
    B(holder,x,y-.018,z,w+.006,.036,d+.006,oak);
   };
   for(let j=0;j<5;j++){
     const x=4.53+.324*(j+.5);
     block(x,-5.875,.324,1.39,1+j);
     B(holder,x-.156,offset+unit*(1+j)-.017,-5.875,.016,.028,1.383,gold);
     B(holder,x,offset+.5*unit*(1+j)-.009,-5.875,.326,unit*(j+1)-.046,1.345,dark);
     B(holder,x,offset+unit*(1+j)+.484,-5.203,.041,1.006,.05,green);
   }
   block(6.865,-5.875,1.43,1.39,6);
   for(let j=0;j<11;j++){
     const z=-5.18+(3.6/11)*(j+.5),y=offset+(7+j)*unit;
     block(6.865,z,1.43,3.6/11,7+j);
     B(holder,6.865,y-.025,z-.151,1.423,.025,.021,gold);
     B(holder,6.18,y+.472,z,.047,.965,.048,green);
   }
   block(6.865,-.865,1.43,1.43,18);
   for(let j=0;j<5;j++){
     const x=6.15-.334*(j+.5),y=offset+(j+19)*unit;
     block(x,-.865,.334,1.43,19+j);
     B(holder,x+.16,y-.021,-.865,.02,.027,1.424,gold);
     B(holder,x,y+.484,-1.552,.045,.979,.049,green)
   }
   rod(holder,[4.58,offset+1.105,-5.205],[6.16,offset+2.055,-5.205],.077,oak);
   rod(holder,[6.18,offset+2.152,-5.16],[6.18,offset+4.22,-1.585],.077,oak);
   rod(holder,[6.14,offset+4.39,-1.552],[4.47,offset+5.184,-1.552],.079,oak);
   B(holder,7.697,offset+3.73,-3.404,.2,7.46,6.61,linen);
   B(holder,6.13,offset+3.73,-6.678,3.331,7.46,.20,linen);
   B(holder,6.056,offset+1.91,-3.344,.193,3.826,3.504,linen);
   B(holder,6.056,offset+.755,-3.344,.208,1.51,3.504,panel);
   B(holder,5.129,offset+1.661,-5.083,2.048,3.32,.164,linen);
   B(holder,5.129,offset+.668,-5.083,2.048,1.34,.193,panel);
   for(const x of [5.395,6.794])B(holder,x,offset+1.093,-1.361,.096,2.2,.176,dark);
   B(holder,6.10,offset+1.094,-1.401,1.313,2.19,.067,oak);
   B(holder,6.10,offset+2.187,-1.398,1.527,.145,.149,dark);
   B(holder,6.593,offset+1.088,-1.309,.152,.055,.049,gold)
 };

 runStair(stairs,-4.179);
 B(stairs,4.507,.506,-4.10,.108,1.013,5.019,panel);
 B(stairs,4.507,1.041,-4.10,.155,.083,5.061,oak);
 B(stairs,6.025,.509,-6.505,3.103,1.019,.115,panel);
 B(stairs,6.025,1.052,-6.505,3.168,.082,.149,oak);
 solid(6.102,-3.35,3.349,6.55);
 // North gallery. Three break-out bays alternate with a clear bypass. The name moves into a niche.

 B(gallery,0,3.688,-13.022,16.4,.301,10.825,0x302927);
 const conduit=alloy(0x5b5148,.436,.67),lacquerPipe=alloy(0x65332b,.366,.49);
 for(let k=0;k<6;k++){
    let z=-8.282-1.739*k;
    B(gallery,.012,3.478,z,5.767,.114,.063,metal);
    for(let s of [-1,1])B(gallery,s*1.122,3.284,z,.036,.444,.031,metal);
    C(gallery,.892,3.216,z,.365,.087,conduit,pi/2);
    C(gallery,-.522,3.214,z,.501,.069,conduit,pi/2);
    B(gallery,.223,3.03,z,2.016,.024,.068,metal)
 }
 C(gallery,.892,3.213,-12.772,.322,10.344,conduit,pi/2);
 C(gallery,-.522,3.214,-12.772,.456,10.344,conduit,pi/2);
 for(let k=0;k<3;k++)C(gallery,.033+.137*k,3.167,-12.811,.066,10.232,k%2?metal:lacquerPipe,pi/2);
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
 const lacquer=alloy(0xc11d22,.342,.18);
 lacquer.emissive.setHex(0x440207);lacquer.emissiveIntensity=.44;
 // Three original-sized letters face south. The remaining two continue
 // around the corner in reading order. Keep an east-west passage behind it.
 for(let j=0;j<5;j++){
  const x=j%2===0?-.684:.733,z=-9.476-j*1.318;
  glyph(now,j,x,1.073,z,.947,1.837,.134,lacquer,.067*(j%2?-1:1));
  B(now,x,.083,z,1.168,.166,.441,metal);
  for(let s of [-1,1])B(now,x+.258*s,.22,z-.071,.042,.277,.05,metal);
  solid(x,z,1.175,.445,()=>now.visible);
  // Retain the lettering on the west return, hung flush to keep the through route open.
  const a=-2.417,b=-15.32-.509*j;
  glyph(inset,j,a,1.682,b,.475,.907,.091,lacquer,pi/2);
 }
 B(inset,-2.505,1.634,-16.341,.093,2.393,2.823,beam);
 B(inset,-2.408,2.864,-16.341,.24,.047,2.897,oak);
 B(inset,-2.357,2.835,-16.341,.028,.021,2.865,shine);
 // The observation window remains a viewpoint. The trial screening layout has no designated location.
 // The opening and the room share a datum, including the timber sill and the
 // height of the viewer. The outside is rendered as geometry, never a flat photo.
 const sightX=2.788, stop=-18.103, other=group(g,sightX,-4.13,stop-6.592);
 const ux0=sightX-2.505,ux1=sightX+2.505;
 for(const [a,b] of [[-8.35,ux0],[ux1,8.35]]){
   B(gallery,(a+b)*.5,1.934,stop-.112,b-a,4.279,.175,linen);
   B(gallery,(a+b)*.5,.547,stop+.027,b-a,1.095,.128,panel);
   B(gallery,(a+b)*.5,1.114,stop+.052,b-a,.048,.15,dark)
 }
 B(gallery,sightX,.392,stop,5.038,.786,.165,panel);
 B(gallery,sightX,3.394,stop,5.068,.924,.284,linen);
 for(let i of [-1,1])B(gallery,sightX+2.522*i,1.823,stop+.037,.107,2.284,.212,dark);
 B(gallery,sightX,2.978,stop,5.15,.133,.249,dark);
 B(gallery,sightX,.819,stop+.116,5.273,.086,.463,oak);
 B(gallery,sightX,.782,stop+.333,5.215,.039,.028,alloy(0x876b3d));
 const no=()=>{},dummy=()=>({intensity:1});
 auditorium({...ctx,root:other,scene:{},backdrop:true,setup:()=>[dummy(),dummy()],light:dummy,
   restrict:no,high:no,portalSet:no,positions:no,solid:no,toggle:run=>run(4,'today',false)});
 // Two 2400 x 440 benches sit behind a 2 m clear viewing strip.
 for(const x of [-1.028,4.452]){
   for(let j of [-1,1])B(future,x+j*.94,.194,-15.513,.097,.387,.407,dark);
   B(future,x,.327,-15.513,2.335,.073,.338,pine);
   for(let j of [-1,0,1])R(future,x+j*.8,.404,-15.513,.79,.073,.44,.014,oak);
   shadow(future,x,-15.513,2.46,.56);
   solid(x,-15.513,2.40,.44,()=>future.visible)
 }
 B(gallery,-5.211,1.66,-12.754,5.238,3.332,.194,panel);
 B(gallery,-2.592,1.724,-16.818,.14,3.46,2.745,linen);
 solid(-5.351,-15.496,5.55,5.656);
 B(gallery,4.471,1.65,-11.341,2.793,3.299,6.873,0x382419);solid(4.461,-11.341,2.875,6.916);
 solid(-5.287,-10.081,5.474,4.943);solid(6.472,-11.682,2.78,7.508);
 solid(0,-18.094,16.6,.447);
 restrict(-7.683,-17.765,7.72,-.252);
 portalSet((x,z)=>{
  if(chapter()===2&&z< -7.961)return 3;
  if(chapter()===3&&z> -7.194)return 2;
  // Scene 7 is selected explicitly, never entered through a fictitious door.
  if(chapter()===3&&z< -17.305&&x>.937&&x<5.8)return 4
 });
 light(base,-1.583,2.815,-2.256,0xffe2aa,11,11,1.64);light(base,4.628,2.823,-4.96,0xf7e4c6,9,7,1.66);
 light(gallery,1.11,2.624,-11.65,0xffc98e,9,9.507,1.7);light(gallery,2.715,2.702,-16.967,0xffebd2,7,6.4,1.56);
 toggle((ch,m)=>{now.visible=m==='now';future.visible=!now.visible;ambient.intensity=ch===2?1.84:1.182;sun.intensity=ch===2?1.47:.652});
 positions((n,m,compact)=>n===2?{
   home:[-6.626,1.631,-3.604,.462,1.742,-3.576,compact?92:74],
   atrium:[3.256,1.723,-3.146,-1.532,-2.667,-5.129,compact?77:60],
   seat:[-4.566,1.613,-2.066,-1.657,.966,-.595,compact?90:72],
   way:[-2.003,1.652,-6.104,.018,1.412,-9.958,compact?88:74],
   stair:[3.803,1.64,-1.021,6.086,-.43,-1.316,77]
 }:{
   home:compact?[.287,1.58,-7.923,-.885,1.332,-12.728,93]:[.549,1.52,-7.974,-.058,1.515,-13.385,73],
   shelf:m==='now'?[.443,1.476,-8.063,-.659,1.111,-9.448,compact?89:72]:[1.588,1.538,-8.683,-1.917,1.19,-9.618,compact?81:64],
   print0:[-.321,1.405,-8.846,-2.03,1.071,-9.133,compact?79:66],
   print1:[-.321,1.405,-11.173,-2.03,1.071,-11.465,compact?79:66],
   print2:[-.321,1.405,-13.511,-2.03,1.071,-13.797,compact?79:66],
   corner:[1.963,1.58,-13.626,-1.56,1.384,-16.571,compact?91:68],
   portal:[1.963,1.432,-17.173,-1.098,1.048,-15.448,compact?80:65],
   back:[-.806,1.591,-17.446,1.212,1.384,-17.931,compact?84:57],
   reel:[.168,1.622,-9.795,2.632,1.509,-11.738,compact?83:63],
   end:[2.224,1.628,-15.986,2.862,1.353,-18.398,compact?90:69],
   enter:[1.963,1.432,-17.173,-1.098,1.048,-15.448,69]
 })
}


function auditorium(ctx){
 const {T,V,root:g,scene,pi,tau,limit,mix,random,white,metal,walnut,red,gold,add,geos,B,R,C,P,O,rod,group,light,setup,matter,bright,canvas,tex,mapped,art,crop,timber,alloy,fabric,grad,glass,flatfx,shadow,glow,letters,tile,exhibit,restrict,solid,portalSet,high,toggle,positions,animate,fresh,renew,defer,pass,note,chapter,mode,mobile,here}=ctx;
 const {pine,sand,ruby,dark,oak,panel,linen,beam,green,shine,copper,steel,botany,glyph,desk,chair,trusses,film,cans,arch,opening,rim,sunlight,frames}=kit(ctx);
 const old=group(g),hotel=group(g),glasswall=group(hotel),solidBay=group(hotel),louver=group(hotel),tree=group(hotel),observatory=group(hotel),rear=group(hotel),canopy=group(hotel),curtains=group(old);
 const [sky,sun]=setup(0xfff3df,0xbca48c,2.05,0xffecc4,1.89,[2.3,7.7,-16.72],[0,0,3.594],16,true);
 scene.fog=new T.FogExp2(0x887e72,.0063);scene.background=new T.Color(0xb6cde5);
 const h=8.07,under=4.13,lightWood=timber(0xb08b63),lightPine=timber(0xc49e6c,'vertical'),upholstery=ctx.fabric(0xa48167,'linen');
 const through=ctx.backdrop,mid=through?-3.562:0,span=through?20.12:27.34;
 tile(g,0,mid,19.419,span,0xa49e91,0,1.3);
 trusses(g,h,0,mid,19.42,span+.18,through?8:10,2.615);
 for(let i of [-1,1]){
  if(i<0&&!through){
    B(g,-9.775,5.904,0,.21,5.447,27.552,linen);
    B(old,-9.756,1.625,1.355,.235,3.25,3.12,lightWood);
    for(const [a,b] of [[-13.83,-.038],[2.756,13.78]]){
     let z=(a+b)*.5,depth=b-a;
     B(g,-9.775,1.674,z,.21,3.402,depth,fabric(0x87837a,'brick'));
     B(g,-9.599,1.732,z,.173,3.474,depth,lightWood);
     B(g,-9.451,.171,z,.128,.273,depth,dark)
    }
  }else{
  B(g,i*9.775,h/2+.268,mid,.21,h+.556,span+.18,linen);
  B(g,i*9.599,1.732,mid,.173,3.474,span+.17,lightWood);
  B(g,i*9.451,.171,mid,.128,.273,span+.18,dark);
  }
  B(g,i*9.466,3.492,mid,.148,.085,span+.185,gold);
  for(let j=-5;j<=(through?1:4);j++){
    let z=j*2.724;
    B(g,i*9.344,4.056,z,.319,8.12,.331,beam);
    B(g,i*9.292,7.863,z,.468,.446,.547,oak);
    if(i>0||j!==0){B(g,i*9.373,2.453,z+1.347,.091,.61,.212,dark);B(g,i*9.261,2.426,z+1.347,.163,.402,.156,shine)}
    opening(g,i*9.477,z+1.35,2.017,1.17,-i*pi*.5,6.26,false);
    B(g,i*9.381,4.687,z+1.236,.102,2.514,2.681,lightPine);
    for(let k=0;k<21;k++)B(g,i*9.294,4.676,z+.131*k,.052,2.37,.041,oak)
  }
 }
 for(let z of through?[-13.621]:[-13.621,13.644])for(let j=0;j<17;j++)B(g,0,8.203+.158*j,z,19.46-j*1.139,.185,.289,linen);
 if(!through){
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
 // The souvenir is silent projection of three dated facade records,
 // not a re-creation of the film programme. No source image is cropped.
 const archiveFrame=group(old),slides=[];
 P(archiveFrame,0,4.091,-12.056,12.811,6.017,bright(0x211d18));
 for(const key of ['history','picture','past']){
   let mount=group(archiveFrame);
   art(mount,key,0,4.091,-12.041,11.9,5.907,0,0xfff3db);
   slides.push(mount);
 }
 const seatLines=[[],[]];
 let printIndex=2;
 const selectSlide=id=>{
    if(id>=0&&id<slides.length)printIndex=id;
    slides.forEach((g,i)=>g.visible=printIndex===i)
 };
 selectSlide(2);
 ctx.auditoriumSeats(seatLines,selectSlide);
 flatfx(old,0,.648,-10.723,13.92,4.364,0xffbb65,.438,true);
 for(let i of [-1,1])for(let j=-3;j<=3;j++){
  let x=i*4.72,z=j*3.311;C(old,x,7.862,z,.029,.47,steel);C(old,x,7.648,z,.74,.097,oak);C(old,x,7.539,z,.64,.155,shine);glow(old,x,7.424,z,1.6,0xffc970,.264)
 }
 for(let i of [-1,1,0]){
  B(old,i*8.956,.014,1.763,i===0?1.128:.812,.026,21.713,ruby);
  for(let k of [-1,1])B(old,i*8.956+k*(i===0?.539:.394),.031,1.755,.027,.006,21.692,gold)
 }
 const oldwood=timber(0x744332),oldRed=ctx.fabric(0x782824,'plush'),seatTop=timber(0x9d4034);
 function seat(x,y,z,u){
   const block=seatLines[y>=under?1:0];
   if(!block.length||Math.abs(block[block.length-1][0][2]-z)>.1)block.push([]);
   block[block.length-1].push([x,y,z]);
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
 for(const levelRows of seatLines)for(const row of levelRows)row.sort((a,b)=>a[0]-b[0]);
 const wallwash=light(old,0,4.74,-9.003,0xffe1b9,49,17,1.54);
 light(old,1.54,5.46,1.961,0xffb06e,32,16,1.58);
 }
 // A transparent end wall and a separate existing side screen. Neither belongs to the proposal.
 const court=group(glasswall,0,0,-13.705);
 const behind=botany(),courtWalls=fabric(0xd9dad6,'plaster'),eaves=alloy(0x494a48,.67,.21);
 let skyline=grad('paleSky',[[0,'#91b0d3'],[.52,'#ebf3fe'],[1,'#f7f2df']],'linear');
 P(court,0,6.11,-12.77,48.62,17.52,mapped(skyline,0xffffff,true,{fog:false}));
 B(court,0,-.125,-4.13,26.726,.228,9.382,fabric(0x958a79,'pave'));
 for(let s of [-1,1]){
  B(court,10.041*s,2.872,-4.176,.284,6.029,11.64,courtWalls);
  B(court,9.971*s,5.984,-4.3,.741,.218,11.79,eaves);
 }
 B(court,0,1.918,-6.76,22.702,4.096,.362,courtWalls);
 B(court,0,4.04,-6.75,22.828,.168,.624,eaves);
 B(court,-3.17,3.027,-8.297,5.7,6.21,.257,linen);
 for(let j=0;j<15;j++)B(court,-3.172,6.17+j*.117,-8.302,5.653-j*.368,.134,.239,linen);
 for(let s of [-1,1])B(court,-3.174+s*1.592,6.932,-8.28,3.896,.192,.878,metal,0,0,-s*.554);
 const stoneSet=[fabric(0x796f63,'stone'),fabric(0x574f44,'stone'),fabric(0x716a61,'stone'),fabric(0x938779,'stone')];
 for(let j=0;j<49;j++){
  let x=random()*15.388-7.694,z=-5.838+random()*2.154;
  const y=.559+random()*1.117+.887*Math.cos(x*1.331)+.433*Math.sin(x*2.616);
  O(court,x,y*.621,z,.55+random()*.764,Math.max(.754,y*.75),.79+random()*.833,stoneSet[j%4],.4*random(),random()*pi,.49*(random()-.5))
 }
 for(let j of [-1,1]){
  behind.tree(court,j*6.035,-.025,-2.814,5.67,4.13,true);
  behind.tree(court,j*2.796,-.025,-4.863,4.846,2.959,true);
 }
 for(let i=-5;i<=5;i++)behind.fern(court,i*1.66,.087,-2.16+random()*.716,.814+random()*.756);
 for(let i=-8;i<=8;i++){
  let x=i*1.194;
  B(court,x,.007,-.771,1.163,.056,1.327,fabric(0x978e7e,'stone'))
 }
 // Ground approach on the west. Geometry is interpreted from the site plan
 // and lane photography. The indoor exhibition has no door into this lobby.
 if(!through){
  const westSide=group(hotel),grey=fabric(0x8d8b84,'brick'),lime=fabric(0xd0cdc3,'plaster'),body=fabric(0x68635d,'oldBrick');
  const gate=group(westSide,-9.774,0,1.367,-pi*.5);
  const walkmat=fabric(0x9f9c93,'pave',false,2.32,.68);
  B(westSide,-11.56,-.097,8.761,4.303,.193,42.177,walkmat);
  B(westSide,-11.61,-.102,-12.923,4.331,.191,2.719,walkmat);
  for(let j of [-1,1]){
   B(westSide,-11.567+j*1.34,.004,7.65,.128,.015,41.464,body);
   for(let i=-8;i<20;i++)B(westSide,-11.567+j*1.34,.012,i*1.414,.134,.017,.031,metal)
  }
  B(westSide,-13.519,3.139,7.37,.397,6.354,42.462,grey);
  B(westSide,-13.279,.23,7.319,.131,.463,42.432,body);
  for(let j of [6.144,6.257,6.325])B(westSide,-13.399,j,7.41,.926,.074,42.36,metal);
  for(let j of [22.09,15.18,8.243,-2.433,-8.523]){
    B(westSide,-13.34,3.054,j,.37,6.134,.418,grey);
    B(westSide,-13.183,4.59,j-.8,.21,1.459,.85,body);
    B(westSide,-13.061,4.59,j-.793,.048,1.244,.676,alloy(0x314051,.36,.32));
    for(let a of [-1,0,1])B(westSide,-13.014,4.59,j-.797+.22*a,.047,1.296,.028,metal)
  }
  B(westSide,-9.573,4.865,20.527,.453,9.951,14.201,lime);
  B(westSide,-9.784,1.061,20.567,.224,2.158,14.368,grey);
  B(westSide,-9.833,2.183,20.567,.322,.125,14.42,body);
  B(westSide,-9.849,4.829,21.784,.146,1.653,2.163,body);
  B(westSide,-9.94,4.827,21.782,.075,1.499,1.942,alloy(0x41505e,.355,.31));
  for(let i=-3;i<=3;i++)B(westSide,-9.989,4.83,21.782+i*.298,.068,1.497,.036,metal);
  B(westSide,-9.698,9.773,20.567,.612,.124,14.243,metal);
  const portico=group(westSide,-13.285,0,11.45,pi*.5);
  B(portico,0,1.396,0,2.052,2.817,.12,0x1d1915);
  for(let i=-6;i<=6;i++)B(portico,i*.139,1.393,.062,.121,2.68,.081,beam);
  B(portico,0,2.834,.061,2.526,.075,.363,metal);B(portico,0,.078,.097,2.287,.166,.238,body);
  for(let i of [-1,1])C(portico,i*.129,1.267,.143,.077,.091,gold,pi/2);
  B(westSide,-11.556,1.851,-13.948,4.522,3.718,.292,grey);
  B(westSide,-11.556,3.748,-13.948,4.737,.146,.724,metal);
  B(westSide,-11.488,2.864,-15.566,7.871,5.919,.221,lime);
  for(let j=0;j<15;j++)B(westSide,-11.486,5.896+j*.161,-15.566,7.657-j*.5,.174,.221,lime);
  for(let i of [-1,1])B(westSide,-11.478+1.981*i,7.024,-15.564,4.922,.171,.491,metal,0,0,-i*.568);
  const lightGray=grad('lane-sky',[[0,'#7f9cc5'],[.64,'#dce7f2'],[1,'#eaeddd']],'linear');
  P(westSide,-11.675,6.732,30.484,31.341,23.36,mapped(lightGray,0xffffff,true),pi);
  B(westSide,-11.681,3.39,29.91,27.827,7.023,.415,grey);
  for(let j=-4;j<=4;j++)opening(westSide,-11.648+j*2.213,29.632,1.23,1.58,0,3.609);
  B(westSide,-11.731,7.14,30.371,28.211,.651,4.217,metal,.312);
  for(let s of [-1,1]){
    B(gate,s*1.611,1.729,.096,.327,3.471,.464,body);
    B(gate,s*1.385,1.572,.04,.176,3.152,.239,beam);
    B(gate,s*1.368,1.57,.18,.032,3.122,.029,alloy(0x9d7846));
    const door=group(gate,s*1.271,0,.041,1.482*s);
    B(door,-s*.619,1.514,0,1.208,2.993,.035,glass(.12));
    for(let j of [0,1])B(door,-s*1.211*j,1.505,0,.081,3.004,.138,metal);
    for(let y of [.109,2.926])B(door,-s*.605,y,0,1.218,.146,.102,metal);
    C(door,-s*1.101,1.261,.096,.043,.841,gold)
  }
  B(gate,0,3.216,.11,3.535,.36,.476,beam);
  B(gate,0,3.464,.397,4.365,.122,1.729,metal);
  B(gate,0,3.395,.428,4.216,.049,1.547,oak);
  B(gate,0,3.36,.944,4.007,.022,.052,shine);
  B(gate,1.998,1.831,.093,.416,1.322,.091,beam);
  letters(gate,'有',1.997,2.064,.144,.357,.43,'#ebcfa1',null);
  letters(gate,'熊',1.997,1.649,.144,.357,.43,'#ebcfa1',null);
  for(let a of [-7.475,-4.573,5.017,9.719,15.387,21.665,25.407]){
   B(westSide,-10.144,.112,a,.566,.224,2.46,body);
   for(let j of [-1,0,1])behind.fern(westSide,-10.147,.201,a+.691*j,.832);
   B(westSide,-10.379,.074,a-.894,.092,.128,.123,metal);
   glow(westSide,-10.411,.151,a-.897,.52,0xffc794,.291)
  }
  for(let a of [-6.316,6.94,16.98]){
   const streetTree=group(westSide,-10.448,.024,a);streetTree.scale.x=.426;
   behind.tree(streetTree,0,0,0,5.251,3.009,true);
   solid(-10.44,a,.362,.33,()=>chapter()===5);
   shadow(westSide,-10.33,a,3.981,3.974,.019,.5)
  }
  // West lane and reception are connected only inside this chapter.
  solid(-9.683,-6.334,.667,13.274,()=>chapter()===5);
  solid(-9.683,15.889,.667,27.052,()=>chapter()===5);
  solid(-.273,17.22,18.606,22.961,()=>chapter()===5);
  for(let a of [-7.475,-4.573,5.017,9.719,15.387,21.665,25.407])solid(-10.147,a,.76,2.526,()=>chapter()===5);
  solid(-13.185,11.442,.551,2.346,()=>chapter()===5)
 }
 // A warm wood ceiling behind, and dark suspended tracks under the retained trusses.
 B(hotel,0,8.841,mid,19.267,.116,span-.043,fabric(0x886b54,'oak'));
 for(let k=-3;k<=3;k++){
   const x=k*2.73;
   B(hotel,x,7.883,mid,.055,.098,span-.227,metal);
   for(let j=-4;j<=2;j++){
    const z=2.7*j;
    C(hotel,x,7.798,z,.112,.143,metal);
    C(hotel,x,7.715,z,.088,.024,shine)
   }
 }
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
 B(hotel,-8.954,3.597,-6.003,.063,2.932,5.472,fabric(0xe7e4de,'linen'));
 C(hotel,-8.897,2.114,-6.003,.066,5.561,metal,pi/2);
 for(let a of [-1,1])B(hotel,-8.927,3.576,-6.003+a*2.725,.048,2.953,.047,metal);
 B(hotel,-8.882,5.151,-6.007,.113,.153,5.885,0x282727);
 // The observation window at the previous upper-seating line is a viewpoint, not an entrance.
 if(!through)B(observatory,0,under-.232,10.13,19.41,.475,7.136,oak);
 B(observatory,0,2.19,6.603,19.388,4.385,.247,lightPine);
 if(!through)for(let x of [-6.13,6.13])B(observatory,x,6.065,6.612,7.224,4.088,.226,linen);
 if(!through)B(observatory,0,under+.398,6.611,19.4,.802,.273,lightWood);
 if(!through)B(observatory,0,7.64,6.624,19.4,1.073,.271,linen);
 B(observatory,0,5.911,6.592,5.222,2.277,.038,glass(.055));
 if(!through)B(observatory,0,under+.815,6.589,5.355,.086,.437,oak);
 for(let x of [-2.557,-1.206,1.206,2.557])B(observatory,x,5.983,6.593,.063,2.197,.132,beam);
 for(let s of [-1,1]){
  if(through)break;
  B(observatory,s*4.058,5.722,10.477,.23,3.336,7.591,linen);
  exhibit(observatory,'oldflat',3.882,5.928,9.351,2.117,1.406,-pi/2,dark);
  exhibit(observatory,'past',-3.882,5.928,9.351,2.117,1.406,pi/2,dark)
 }
 if(!through)B(observatory,0,7.363,10.112,8.366,.283,7.133,linen);
 for(let j=0;j<93;j++)B(hotel,-9.2+j*.2,2.553,6.433,.082,3.594,.132,0x906e4c);
 const print=crop('lounge','woodcut',[.535,.275,.18,.379],.718);
 B(hotel,0,2.548,6.214,3.29,3.96,.17,dark);
 art(hotel,print,0,2.548,6.108,3.137,3.813,pi);
 B(hotel,0,4.667,6.307,3.221,.062,.177,shine);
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
 const px=[-2.64,-.88,.88,2.64],arms=[-1,1],cc=timber(0x885635),softSeat=ctx.fabric(0x573a32,'leather');
 const internal=group(canopy,0,0,-1.115);
 for(let s of arms){
   B(internal,s*2.862,3.241,0,.187,.211,5.898,cc);
   B(internal,s*4.321,3.241,0,.132,.211,10.43,cc);
   B(internal,0,3.242,5.093*s,8.73,.207,.133,cc);
   B(internal,0,3.241,2.766*s,5.854,.181,.182,cc);
   B(internal,0,3.221,3.914*s,8.618,.144,2.263,oak);
   for(let j=0;j<4;j++){
    let z=px[j],x=s*2.892;
    B(internal,x,1.596,z,.153,3.169,.152,lightWood);
    for(let i of [-1,1])B(internal,x+s*.079,1.78,z+i*.043,.013,2.826,.013,alloy(0x635447,.451,.51));
    B(internal,x+s*.079,1.713,z,.028,2.978,.067,fabric(0x99816c,'walnut',true));
    B(internal,x+s*.079,2.956,z,.077,.312,.104,alloy(0xc8a971,.411,.62));
    B(internal,x+s*.097,3.136,z,.131,.032,.113,shine);
    glow(internal,x+s*.157,3.061,z,.826,0xffbf62,.37)
    B(internal,x+s*.086,1.738,z,.049,.48,.082,metal);
    B(internal,x+s*.116,1.761,z,.038,.386,.061,shine);
    B(internal,x,3.095,z,.237,.112,.219,metal);
    glow(internal,x+s*.147,1.758,z,.897,0xffc066,.276);
    B(internal,x+s*.631,3.161,z,1.458,.164,.106,cc)
   }
   for(let j=0;j<3;j++){
    let zz=px[j]+.88,x=s*3.036;
    B(internal,x,.287,zz,.696,.149,1.698,oak);
    R(internal,x,.423,zz,.696,.119,1.695,.048,softSeat);
    R(internal,x,.37,zz,.698,.014,1.678,.006,alloy(0x875e47,.6,.33));
    B(internal,x,.212,zz,.578,.02,1.643,shine);
    flatfx(internal,x+s*.146,.017,zz,1.197,2.538,0xffb871,.37,true);
    for(let k of [-1,1])C(internal,s*2.852,.719,zz+k*.759,.196,.017,alloy(0x695649,.42,.55),pi/2);
    C(internal,s*2.852,.719,zz,.211,1.511,softSeat,pi/2);
    for(let i of arms)B(internal,x,.141,zz+i*.589,.434,.284,.106,cc);
    let bay=s===1&&j===1?solidBay:internal;
    B(bay,s*3.612,3.236,zz-(bay===solidBay?1.115:0),1.437,.126,1.701,oak)
   }
   for(let z of [-.885,.885]){
    C(internal,s*3.617,.336,z,.036,.67,steel);C(internal,s*3.617,.676,z,.441,.037,sand);
    C(internal,s*3.617,.654,z,.389,.023,alloy(0x8e7048));C(internal,s*3.617,.026,z,.271,.047,steel)
   }
 }
 for(let j=-2;j<=2;j++)B(louver,3.605,3.231,-1.115+j*.32,1.39,.071,.056,lightWood);
 B(tree,0,.042,-1.106,5.544,.091,5.474,fabric(0x8d806a,'terrazzo'));
 const garden=botany();
 let rocks=[fabric(0xc7bfaf,'stone'),fabric(0x746861,'stone'),fabric(0x9f947d,'stone'),fabric(0x60594c,'stone')];
 for(let j=0;j<682;j++){
   const major=(j%33===0),s=major?.223+.25*random():.039+.097*random();
   let xx=random()*5.1-2.55,zz=random()*5.091-3.67;
   if(major&&Math.abs(xx)<.9)xx+=1.412;
   O(tree,xx,.088+s*.29,zz,s*(.85+.26*random()),s*(.49+.345*random()),s*(.64+.47*random()),rocks[j%4],.421*random(),tau*random(),random()*.678)
 }
 for(let i=0;i<13;i++){
  const a=i*2.3995,x0=Math.sin(a)*1.698,z0=Math.cos(a)*1.995-1.11,r=.51+.549*random();
  garden.fern(tree,x0,.12,z0,r)
 }
 for(let [x,z,h,d] of [[-1.994,-3.063,4.117,1.892],[-1.369,.213,4.621,2.184],[.684,.729,3.412,1.827],[1.834,-.521,4.311,2.429],[1.337,-2.942,3.195,1.882],[.373,-1.316,5.191,2.543],[-1.967,-1.302,2.635,1.814]]){
   garden.tree(tree,x,.145,z,h,d);
   shadow(tree,x,z,1.943,1.961,.101,.52)
 }
 for(let i of [-1,1])for(let j=0;j<3;j++){
   const x=2.114*i,z=-2.86+j*1.754;
   C(tree,x,.139,z,.121,.098,metal);C(tree,x,.204,z,.096,.021,shine);glow(tree,x,.232,z,.979,0xffb965,.26);
   flatfx(tree,x,.112,z,1.757,1.213,0xffbb6d,.2,true)
 }
 shadow(hotel,0,-1.127,13.527,14.804,.017,.62);
 // Existing waiting groups and tables. Hospitality use remains unchanged.
 for(let j of [-1,1]){
   B(hotel,0,.328,3.627+j*1.3,3.171,.367,.757,linen);
   R(hotel,0,.647,3.627+j*1.611,3.171,.753,.229,.063,upholstery);
   for(let k=-1;k<=1;k++)R(hotel,1.029*k,.712,3.627+j*1.468,1.021,.626,.187,.089,fabric(0xe0d3b5,'linen'),0,-.095*j);
   R(hotel,0,.507,3.627+j*1.247,2.991,.126,.641,.05,fabric(0xe9dbbf,"linen"));
   for(let k of [-1,1])B(hotel,k*1.47,.504,3.62+j*1.29,.196,.495,.684,oak);
   chair(hotel,j*2.373,0,3.67,j*pi/2,softSeat,.763,true)
 }
 desk(hotel,0,.386,3.6,1.51,1.121,lightWood,dark);B(hotel,.318,.428,3.711,.269,.041,.276,linen);C(hotel,-.38,.59,3.784,.21,.38,0x787555);
 for(let j=-3;j<=3;j++){
   let x=j*2.488,z=-10.158-(j%2)*.733;
   C(hotel,x,.095,z,.643,.125,steel);C(hotel,x,.396,z,.103,.68,steel);C(hotel,x,.777,z,1.197,.079,sand);
   for(let a of [0,2.093,4.186])chair(hotel,x+.955*Math.sin(a),0,z+.955*Math.cos(a),a,lightWood,.556,true);
   C(hotel,x,.847,z,.177,.044,alloy(0xa48e64));C(hotel,x,.943,z,.037,.214,alloy(0xa48e64));add(hotel,geos.cap,shine,x,1.031,z,.241,.229,.241);shadow(hotel,x,z,3.106,2.849)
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
  for(let s of [-1,1])chair(hotel,-6.823+s*1.08,0,z,s*pi/2,upholstery,.741,true)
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
 if(!through)portalSet((x,z,last)=>{if(chapter()===5&&z>.29&&z<2.48){if(x>-9.441&&last<=-9.441)return 'lobby';if(x< -10.011&&last>=-10.011)return 'lane'}});
 toggle((n,m,transition,from)=>{
   old.visible=m==='past';hotel.visible=!old.visible;
   if(n===4)restrict(-3.28,6.909,3.28,7.328);else restrict(-12.923,-12.756,8.779,27.45);
   sky.intensity=m==='past'?.99:1.563;sun.intensity=m==='past'?.343:1.75;
   solidBay.visible=m!=='light';louver.visible=!solidBay.visible;
   if(transition&&m==='light'){animate(625,t=>{louver.scale.y=.99+t*.01})}
   fresh()
 });
 positions((n,m,compact)=>n===4?{
   home:[0,5.777,7.297,0,3.369,-6.426,compact?91:69],
   search:[0,5.777,7.297,0,2.01,-5.437,compact?84:69],
   tree:[.006,5.773,7.089,.008,.187,-1.012,compact?89:73],
   screen:[-.172,5.749,7.081,.029,3.796,-12.727,compact?76:43],
   across:[1.016,5.646,7.278,-5.718,3.253,-6.472,compact?88:68]
 }:{
   lane:[-11.69,1.628,25.524,-11.466,2.065,6.148,compact?82:65],
   bend:[-11.758,1.631,7.83,-10.339,1.66,1.244,compact?85:73],
   arrival:[-12.34,1.625,1.756,-7.932,1.68,1.339,compact?87:72],
   overlook:[-3.24,1.611,4.427,.048,5.106,6.509,compact?92:66],
   lobby:[-7.574,1.592,1.37,-.242,1.932,-.632,compact?91:73],
   home:[6.13,1.432,-1.115,.01,1.866,-1.116,compact?96:76],
   slat:[4.867,1.246,-1.112,3.428,3.197,-1.115,compact?93:84],
   side:[-4.377,1.606,-2.031,-9.541,3.546,-5.815,compact?80:64],
   garden:[.021,1.637,-5.167,.105,2.391,-13.363,compact?93:72],
   wall:[-4.311,1.571,4.414,-.593,2.034,4.355,compact?92:71],
   foyer:[-4.893,1.683,4.814,.456,2.621,-1.016,compact?88:76],
   roof:[4.756,1.586,-6.953,-.84,6.394,.493,compact?88:73]
 })
}


function screen(ctx){
 const {T,V,root:g,scene,pi,tau,limit,mix,random,white,metal,walnut,red,gold,add,geos,B,R,C,P,O,rod,group,light,setup,matter,bright,canvas,tex,mapped,art,crop,timber,alloy,fabric,grad,glass,flatfx,shadow,glow,letters,tile,exhibit,restrict,solid,portalSet,high,toggle,positions,animate,fresh,renew,defer,pass,note,chapter,mode,mobile,here}=ctx;
 const {pine,sand,ruby,dark,oak,panel,linen,beam,green,shine,copper,steel,botany,glyph,desk,chair,trusses,film,cans,arch,opening,rim,sunlight,frames}=kit(ctx);
 const day=group(g),night=group(g),curt=group(g),sides=group(g),daylight=group(day),lights=group(night),seatGroup=group(night),display=group(night);
 // A 5.40 by 5.40 m trial layout inside the public upper floor. Step-free furniture moves within the room.
 const [sky,sun]=setup(0xffefdb,0xb6a288,1.82,0xffdaab,1.26,[-3.184,3.021,2.076],[0,.19,-1],5,true);
 scene.background=new T.Color(0x3a302c);scene.fog=new T.FogExp2(0x84513e,.018);
 tile(g,0,.379,6.491,7.196,0x988776);
 trusses(g,3.447,0,.226,6.533,6.754,4,.856,0);
 const burgundy=ctx.fabric(0x781e19,'plush'),back=ctx.fabric(0x441b19,'plush');
 B(g,0,1.853,-2.914,6.899,3.888,.152,linen);
 B(g,0,.601,-2.802,6.782,1.204,.108,panel);
 B(g,0,1.867,4.052,6.748,4.165,.211,dark);
 B(g,0,4.085,-2.934,6.751,.945,.174,linen);B(g,0,4.075,3.894,6.531,.918,.289,dark);
 for(let i of [-1,1]){
   if(i<0){
     B(g,i*3.227,1.925,.191,.162,3.85,7.612,linen);
     B(g,i*3.126,.604,.24,.094,1.208,7.587,panel)
   }else{
    for(let [z,d] of [[-2.812,.95],[1.407,5.021]]){
      B(g,3.227,1.925,z,.162,3.85,d,linen);B(g,3.126,.604,z,.094,1.208,d,panel)
    }
    B(g,3.226,3.221,-1.71,.186,1.607,1.331,linen);
    B(g,3.064,2.42,-1.711,.364,.153,1.374,pine);
    B(g,3.048,2.335,-1.711,.052,.022,1.164,shine);
    for(let side of [-1,1])B(g,3.062,1.213,-1.712+side*.617,.372,2.43,.141,oak);
    B(g,3.375,.031,-1.717,1.018,.069,1.348,oak);
    B(g,4.331,1.631,-1.66,.145,3.276,4.445,panel);
    B(g,3.746,1.636,-2.395,1.181,3.288,.118,beam);
    B(g,3.794,1.64,-.914,1.205,3.271,.091,linen)
   }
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
 cans(g,3.039,.675,3.312,2.023,-pi/2,.641,false);
 B(g,2.94,.327,.675,.317,.653,3.312,oak);
 B(g,0,2.99,-2.313,3.118,.119,.112,0xefe9dc);
 C(g,0,3.172,.046,.06,.545,metal);
 R(g,0,2.897,.056,.457,.163,.352,.037,alloy(0x969082,.59,.28));
 for(let i=0;i<10;i++)B(g,.007+.019*i,2.89,.236,.009,.09,.005,0x272420);
 for(let i of [-1,1]){B(g,i*.23,2.91,.079,.006,.064,.143,metal);C(g,i*.176,2.806,.156,.035,.019,metal)}
 B(g,-.132,2.914,.236,.032,.012,.01,bright(0xcac18e));
 C(g,0,3.383,.046,.18,.052,metal);
 C(g,-.109,2.897,-.131,.112,.091,metal,pi/2);
 C(night,-.109,2.897,-.183,.071,.012,shine,pi/2);glow(night,-.109,2.897,-.19,.481,0xffdae2,.421);
 // Sliding textile enclosure and stacked seating states are mutually exclusive.
 const drops=[];
 function pleats(v,n,x,z,w,ry){
  const width=w*n, height=2.889, loose=n>16, cols=Math.ceil(width*(loose?32:48)),rows=19,curve=[];
  let positions=[],uv=[],indices=[];
  for(let j=0;j<=rows;j++){
   let t=j/rows;
   for(let i=0;i<=cols;i++){
    let u=i/cols, p=(u-.5)*width, phase=tau*(loose?Math.round(width*3.88):Math.round(width*6.8))*u;
    phase+=.311*Math.sin(p*11+2.1*t)+.21*Math.sin(p*4-t*1.75)*t;
    let y=.036+height*t+(1-t)*.015*Math.sin(phase+.112);
    let tie=loose?1:1-.42*Math.exp(-Math.pow((t-.414)*4,2));
    let d=(.083*Math.cos(phase)+.016*Math.cos(2*phase+1.1))*(.81+.23*t)*tie;
    p=p*tie+.014*Math.sin(phase*.337+3*t)*(1-t);if(!loose)d+=.047*Math.sin(t*4);
    positions.push(p,y,d);uv.push(u*width/.763,t*3.9);
    if(i&&j){
     const k=i+j*(cols+1);
     indices.push(k-cols-2,k-cols-1,k,k-cols-2,k,k-1)
    }
   }
  }
  let geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geo.setAttribute('archUv',new T.Float32BufferAttribute(new Float32Array(uv.length),2));
  geo.setIndex(indices);geo.computeVertexNormals();
  const velvet=fabric(0x7f2020,'plush');velvet.side=T.DoubleSide;
  const cloth=new T.Mesh(geo,velvet);cloth.rotation.y=ry;cloth.position.set(x,0,z);
  cloth.castShadow=cloth.receiveShadow=true;v.add(cloth);
  if(loose)drops.push({cloth,x,z,w:width,ry});
  for(let i=0;i<=n;i+=2){
    let a=(i/n-.5)*width;
    C(v,x+a*Math.cos(ry),2.916,z-a*Math.sin(ry),.023,.097,alloy(0x6b543d))
  }
 }
 pleats(night,60,0,-2.516,.089,0);
 for(let s of [-1,1]){
    if(s<0)pleats(night,56,s*2.496,0,.094,-s*pi/2);
    else pleats(night,39,s*2.496,.763,.094,-s*pi/2);
    for(let t of [-1,1]){
      pleats(daylight,6,s*2.394,t*2.319,.093,-s*pi/2);
      R(daylight,s*2.394,1.206,t*2.319,.221,.074,.368,.028,oak)
    }
    pleats(g,12,s*2.155,2.693,.093,pi);
    R(g,s*2.156,1.259,2.693,.707,.085,.228,.038,oak)
 }
 const memories=[];
 B(display,0,1.892,-2.306,2.814,1.701,.031,bright(0xe9dfcd));
 // The same archival print can be placed on the table or fed to the projector.
 P(display,0,1.898,-2.281,2.755,1.472,bright(0x242322));
 for(const [label,key,ratio] of [['广陵路 · 雨篷下','past',1243/1063],['一九六三 · 座席登记','archive',720/1056],['修缮前 · 观众厅','oldhall',232/178]]){
  const image=group(display),paper=group(daylight,.176,.791,.124,-.097);
  const ph=1.372,pw=ph*ratio;
  P(image,0,1.898,-2.277,pw+.034,ph+.033,bright(0xf2e6cf));
  art(image,key,0,1.898,-2.272,pw,ph,0,0xfff3e1);
  const h=.407,w=h*ratio;
  P(paper,0,0,.028,w+.049,h+.099,bright(0xf5ead5),0,-pi/2);
  art(paper,key,0,.002,0,w,h,0,0xf6eee1,-pi/2);
  const sign=canvas('reverse-'+key,840,80,(q,w,h)=>{
   q.fillStyle='#efe5d2';q.fillRect(0,0,w,h);q.fillStyle='#6a3b25';
   q.textAlign='center';q.textBaseline='middle';q.font='bold 52px "Songti SC",SimSun,serif';q.fillText(label,w/2,h/2)
  });
  P(paper,0,.003,.243,.296,.029,mapped(sign),0,-pi/2);
  memories.push({image,paper,key})
 }
 ctx.prints(k=>{for(let m of memories)m.image.visible=m.paper.visible=m.key===(k||'past')});
 B(display,0,1.045,-2.29,2.906,.036,.034,0x56382a);
 B(display,0,2.804,-2.308,2.816,.174,.024,bright(0xe9dfcd));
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
 for(let j=0;j<3;j++)art(daylight,['picture','oldflat','history'][j],[-.594,-.311,.688][j],.78,-.116+j%2*.243,.232,.214,0,0xfbefda,-pi/2);
 for(let i=0;i<6;i++)chair(daylight,-1.942,.106*i,-1.878+i*.031,pi,0x803024,.537);
 solid(0,0,1.953,2.425,()=>day.visible);solid(-1.942,-1.799,.616,.79,()=>day.visible);
 flatfx(daylight,-1.788,.016,.24,3.164,5.426,0xffbc6c,.224,true);
 flatfx(display,0,.007,-1.74,3.861,2.179,0xffd9b1,.097,true);
 const movieLight=light(night,0,1.857,-2.024,0xffdfc5,6.976,6.113,1.62);
 light(g,-1.863,2.61,2.017,0xffb577,4,7,1.61);light(g,2.029,2.531,1.387,0xffbe7e,3.97,7,1.66);
 light(daylight,-.816,3.027,-.488,0xffe3bb,11.21,8,1.69);
 B(g,2.714,2.276,-1.66,.116,.174,1.221,metal);
 for(let j of [0,1,2,3])C(g,2.863,1.148,-1.151-j*.044,.081,2.297,burgundy);
 restrict(-2.273,-2.099,2.775,3.774);
 solid(2.694,1.427,.847,5.157);
 portalSet((x,z)=>x>2.389&&z< -1.379?3:undefined);
 solid(-2.169,2.662,1.115,.174);solid(2.169,2.662,1.115,.174);
 toggle((n,m,action)=>{
  night.visible=m!=='talk';day.visible=!night.visible;sky.intensity=day.visible?1.876:.751;sun.intensity=day.visible?1.533:.251;
  if(action&&night.visible){
    animate(920,t=>{movieLight.intensity=6.976*t;
      for(const {cloth,x,z,w,ry} of drops){
        const ease=.091+.909*Math.min(t*1.38,1);cloth.scale.x=ease;
        cloth.position.x=x+w*.5*Math.cos(ry)*(1-ease);cloth.position.z=z-w*.5*Math.sin(ry)*(1-ease)
      }
      display.scale.set(1,Math.max(.012,t),1);display.position.y=2.737*(1-t)})
  }else{
   for(const {cloth,x,z} of drops){cloth.scale.x=1;cloth.position.set(x,0,z)}
   display.scale.set(1,1,1);display.position.y=0;movieLight.intensity=6.976}
 });
 const roll=group(g);
 positions((n,m,compact)=>({
   door:[2.137,1.594,-1.728,-1.286,1.174,.452,compact?97:78],
   exit:[.911,1.547,-1.494,3.168,1.133,-1.679,compact?92:69],
   home:[0,1.571,3.578,0,1.481,-1.763,compact?98:63],
   aisle:m==='talk'?[1.689,1.599,1.837,-.184,1.145,-.372,compact?89:68]:[.043,1.184,1.163,-.088,1.667,-2.14,compact?96:66],
   print:m==='talk'?[.728,1.587,1.528,.129,.636,.45,compact?70:47]:[-.024,1.323,.688,.004,1.731,-2.236,compact?78:53],
   left:m==='talk'?[-1.962,1.57,1.913,0,1.161,0,compact?87:72]:[-2.075,1.601,.924,.089,1.379,-1.83,compact?95:79],
   screen:[m==='talk'?-1.512:.137,1.57,-.518,.083,1.887,-2.314,compact?95:63],
   back:[.073,1.56,-1.692,.073,1.297,1.606,compact?99:78]
 }))
}
return {front,upper,auditorium,screen}
})();

