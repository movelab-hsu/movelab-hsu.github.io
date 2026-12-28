// 첫 화면 빛: 그림(hero-v10.jpg, 좁은 화면은 hero-v10-s.jpg)은 그대로 두고 그 위에서 모터 축이 돌고, 전류와 배터리 빛이 흐른다.
// 불러오지 못하면 움직이지 않는 그림이 그대로 보인다. 좌표는 원본 그림(1672 x 941) 기준이다. 실제 그림은 위로 34 늘렸고(1672 x 975), 넓은 화면은 양옆도 414씩 늘려 2500 x 896이다.
(()=>{
const pic=document.querySelector('.pic');if(!pic)return;
let W=1672,H=975,X0=0;const Y0=34;const TAU=Math.PI*2,base=pic.querySelector('img');
let c=null; // 지금 그리는 조각
// 빛 번짐은 색마다 한 번만 그려 두고 크기와 밝기만 바꿔 찍는다 (매번 새로 만들면 느리다)
const SP={},sprite=col=>SP[col]||(SP[col]=(()=>{const k=document.createElement('canvas'),x=k.getContext('2d');k.width=k.height=128;const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,`rgba(${col},1)`);g.addColorStop(.35,`rgba(${col},.42)`);g.addColorStop(1,`rgba(${col},0)`);x.fillStyle=g;x.fillRect(0,0,128,128);return k})());
const glow=(x,y,r,col,a,sx=1)=>{if(a<=.004)return;c.globalAlpha=Math.min(1,a);c.drawImage(sprite(col),x-r*sx,y-r,2*r*sx,2*r);c.globalAlpha=1};
// 꺾은선 위의 점: 길이 비율 u(0~1)
const track=P=>{const d=[0];for(let i=1;i<P.length;i++)d.push(d[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const T=d[d.length-1];
 return{T,at(u){u=Math.min(1,Math.max(0,u))*T;let i=1;while(i<d.length-1&&d[i]<u)i++;const k=(u-d[i-1])/(d[i]-d[i-1]);return[P[i-1][0]+(P[i][0]-P[i-1][0])*k,P[i-1][1]+(P[i][1]-P[i-1][1])*k]}}};
// 선을 따라 꼬리를 끌며 흐르는 빛
const flow=(t,u,len,w,col,a)=>{const n=14;c.lineCap='round';for(let i=0;i<n;i++){const k=i/n,p=u-len*(1-k),q=u-len*(1-(i+1)/n);if(q<=0||p>=1)continue;const A=t.at(p),B=t.at(q),e=Math.min(1,Math.min(q,1-p)*8);c.strokeStyle=`rgba(${col},${a*k*k*e})`;c.lineWidth=w;c.beginPath();c.moveTo(A[0],A[1]);c.lineTo(B[0],B[1]);c.stroke()}};
const HV=[track([[514,472],[532,470],[556,471],[580,479],[600,492],[614,501]]),track([[520,467],[545,468],[574,473],[596,484],[618,500]])];
const FEED=track([[810,572],[832,573],[848,580],[860,593]]);
const BAR=track([[80,545],[108,564],[160,577],[250,590],[400,603],[480,600],[530,590],[575,574]]);
const FOG=track([[336,676],[420,749],[562,744],[514,646]]);
const CELL=[[588,472],[797,459],[984,469],[1096,479],[938,503],[842,513],[713,492]];
// 원호. 각도 0은 위, 파이는 아래
const arc=(C,U,V)=>p=>[C[0]+Math.cos(p)*U[0]+Math.sin(p)*V[0],C[1]+Math.cos(p)*U[1]+Math.sin(p)*V[1]];
const A1=arc([974.3,611.7],[-9.6,-56.8],[39.6,-6.6]),A2=arc([1006.5,606.3],[-9.6,-56.8],[39.6,-6.6]);        // 구동 모터 권선
const S1=arc([885,623],[0,-30],[8.3,0]),S2=arc([903,620.5],[0,-30],[8.3,0]);                       // 회전축
// 고관절 모터: 축은 다른 관절처럼 옆을 향한다. 축방향 자속형(AFPMSM), 12슬롯 10극, 치마다 코일 하나인 집중권. 고정자 앞면의 점을 화면 좌표로 옮긴다
const AF=(r,p)=>{return[1424+42*(.891*r*Math.cos(p)-.5675),546-42*r*Math.sin(p)]};
const sect=(r0,r1,p,h0,h1)=>{const o=[];for(let i=-3;i<=3;i++)o.push(AF(r1,p+h1*i/3));for(let i=3;i>=-3;i--)o.push(AF(r0,p+h0*i/3));return o};
const COIL=[...Array(12)].map((_,k)=>{const p=k*Math.PI/6;return[sect(.39,1.01,p,.215,.25),sect(.50,.90,p,.03,.125)]});
const AFW=1.05; // 허벅지 모터의 기계 각속도 (rad/s)
const ROT=new Image();ROT.src='img/rotor-v2.jpg';
// 화면 속 모터 (3D로 만든 헤어핀 모터). 넓은 화면과 좁은 화면의 자리와 크기가 다르다. A: 앞뒤 엔드턴, F: 커플링 앞면, S: 윤곽선
const HM=[{A:[arc([886.5,235.5],[-7.9,-90.8],[50.8,-4.4]),arc([856.7,238.1],[-7.9,-90.8],[50.8,-4.4]),arc([975.8,227.7],[-7.9,-90.8],[50.8,-4.4]),arc([1003.8,225.3],[-7.9,-90.8],[50.8,-4.4])],F:[789.3,244.0,24.3,43.5],K:1.00,X:[735,1100],S:[[[1064,132],[1051,124],[1045,122],[1040,122],[1039,121],[1016,121],[1011,119],[985,120],[974,116],[957,116],[956,115],[956,109],[954,102],[881,108],[879,109],[879,113],[880,114],[880,126],[879,127],[872,127],[863,131],[852,132],[845,134],[832,141],[824,148],[812,166],[812,168],[807,178],[805,187],[799,190],[786,191],[778,195],[771,203],[762,224],[761,225],[751,227],[745,235],[740,235],[737,237],[735,241],[735,252],[736,255],[739,259],[741,260],[748,260],[756,267],[765,267],[770,273],[774,281],[783,291],[792,295],[813,295],[815,297],[816,301],[818,303],[820,308],[830,322],[837,329],[847,336],[865,342],[884,342],[885,343],[885,348],[884,349],[883,356],[878,358],[871,358],[870,360],[872,366],[873,365],[884,365],[885,364],[895,364],[896,363],[906,363],[907,362],[918,362],[919,361],[929,361],[930,360],[941,360],[942,359],[952,359],[953,358],[964,358],[965,357],[975,357],[976,356],[1005,354],[1006,353],[1005,347],[993,347],[991,344],[991,338],[992,337],[1000,334],[1005,330],[1024,329],[1033,326],[1037,323],[1053,322],[1069,315],[1078,307],[1084,299],[1092,283],[1095,274],[1095,271],[1098,262],[1098,257],[1099,256],[1099,249],[1100,248],[1100,215],[1099,214],[1099,206],[1097,200],[1097,195],[1091,174],[1081,153],[1071,139]]]},
{A:[arc([637.2,235.0],[-6.8,-78.1],[43.7,-3.8]),arc([611.6,237.3],[-6.8,-78.1],[43.7,-3.8]),arc([714.0,228.3],[-6.8,-78.1],[43.7,-3.8]),arc([738.1,226.2],[-6.8,-78.1],[43.7,-3.8])],F:[553.6,242.3,20.9,37.4],K:0.86,X:[507,821],S:[[[789,145],[776,138],[766,137],[765,136],[761,136],[760,137],[750,137],[745,135],[722,136],[719,134],[712,133],[711,132],[698,132],[697,131],[697,122],[695,120],[693,121],[682,121],[681,122],[671,122],[670,123],[659,123],[658,124],[648,124],[647,125],[636,125],[635,126],[632,126],[631,127],[632,128],[632,140],[630,142],[624,142],[615,146],[604,147],[592,153],[582,162],[577,169],[572,179],[568,190],[568,193],[563,196],[551,197],[545,200],[539,206],[531,224],[529,226],[526,226],[521,228],[517,234],[513,234],[508,238],[507,241],[508,251],[512,256],[519,256],[526,262],[533,262],[538,268],[544,278],[551,284],[556,286],[574,286],[588,308],[600,319],[617,326],[634,326],[636,328],[635,338],[633,340],[624,340],[624,346],[625,347],[626,346],[637,346],[638,345],[648,345],[649,344],[660,344],[661,343],[671,343],[672,342],[683,342],[684,341],[694,341],[695,340],[705,340],[706,339],[739,337],[740,336],[740,331],[739,330],[730,331],[727,327],[727,323],[728,322],[730,322],[740,316],[757,315],[767,310],[781,309],[793,304],[796,302],[807,290],[812,281],[818,264],[818,260],[820,254],[820,248],[821,247],[821,216],[820,215],[820,208],[819,207],[818,198],[813,181],[806,166],[797,153]]]}];
const quad=(f,g,a,b)=>{c.beginPath();for(let i=0;i<=4;i++)c.lineTo(...f(a+(b-a)*i/4));for(let i=4;i>=0;i--)c.lineTo(...g(a+(b-a)*i/4));c.closePath();c.fill()};
// 돌아가는 원통의 줄무늬: n개가 한 바퀴를 채운다
const slots=(f,g,n,th,wd,dark,lite)=>{for(let i=0;i<n;i++){const p=((i/n*TAU+th)%TAU+TAU)%TAU;if(p>=Math.PI)continue;const s=Math.sin(p),e=Math.min(1,s*3);if(s<.06)continue;
 if(dark){c.fillStyle=`rgba(${dark},${.85*e})`;quad(f,g,p-wd,p+wd)}
 c.fillStyle=`rgba(${lite},${(.35+.6*s)*e})`;quad(f,g,p+wd*1.25,p+wd*2.5)}};
// 고정자 권선: 자리는 그대로, U V W 상이 차례로 밝아진다 (4극, 상대 6개가 보인다)
const phases=(f,g,th,col,a)=>{for(let k=0;k<6;k++){const v=.5+.5*Math.cos(k*Math.PI/3-2*th),e=a*v*v;if(e<.01)continue;for(let i=0;i<6;i++){const p=(k+(i+.5)/6)*Math.PI/6;c.fillStyle=`rgba(${col},${e*(i==0||i==5?.45:1)*Math.min(1,Math.sin(p)*2.2)})`;quad(f,g,p-.0436,p+.0436)}}};
const beat=(f,d)=>{const x=((f*.42-d)%1+1)%1;return Math.exp(-x*6)*Math.min(1,x*18)};
const spin=f=>f*1.8,pulse=f=>.5+.5*Math.sin(f*2.1);
const lit=()=>{c.globalCompositeOperation='lighter'};
const battery=f=>{lit();c.save();c.beginPath();CELL.forEach(p=>c.lineTo(...p));c.closePath();c.clip();
 for(let i=0;i<2;i++){const u=(f*.34+i*.5)%1,x=430+u*860,g=c.createLinearGradient(x-150,0,x+34,30),a=.62*Math.min(1,(1-u)*5);g.addColorStop(0,'rgba(20,120,255,0)');g.addColorStop(.8,`rgba(50,170,255,${a})`);g.addColorStop(.93,`rgba(150,225,255,${a})`);g.addColorStop(1,'rgba(120,220,255,0)');c.fillStyle=g;c.fillRect(500,360,640,100)}c.restore()};
const cable=f=>{lit();for(let i=0;i<3;i++){const u=(f*.55+i/3)%1;HV.forEach((t,j)=>{const v=(u+j*.16)%1,p=t.at(v),a=Math.sin(v*Math.PI);flow(t,v,.3,4,'255,205,130',.8);glow(p[0],p[1],12,'255,215,150',.8*a)})}};
const drive=f=>{const th=spin(f),pu=pulse(f);
 // 권선(헤어핀)은 고정자라 절대 돌리지 않는다. 도는 것은 축뿐이다
 slots(S1,S2,7,th,.13,'20,30,46','225,238,255');
 lit();phases(A1,A2,th,'255,120,40',.36);glow(1030,606,80,'255,110,30',.10+.10*pu,.6);
 for(let i=0;i<3;i++){const w=(f*.8+i/3)%1,q=FEED.at(w);flow(FEED,w,.4,4,'255,205,130',.8);glow(q[0],q[1],11,'255,180,90',.75*Math.sin(w*Math.PI))}};
const front=f=>{lit();const pu=pulse(f);flow(BAR,(f*.30)%1.25,.24,5,'190,235,255',.75);flow(FOG,(f*.30+.55)%1.25,.4,4,'170,225,255',.7);glow(500,597,80,'70,160,255',.12+.10*pu,1.1);glow(105,562,46,'70,160,255',.12+.08*pu)};
const floor=f=>{lit();glow(1035,835,46,'255,120,40',.10+.10*pulse(f),.3)};
// 화면 속 모터: 앞뒤 헤어핀 엔드턴은 제자리에서 상마다 차례로 밝아지고, 가운데 축만 돈다
const holo=f=>{const m=HM[mode?1:0],th=spin(f);lit();phases(m.A[0],m.A[1],th,'255,120,35',.42);phases(m.A[3],m.A[2],th,'255,115,35',.30);
 glow(...m.A[1](1.6),70*m.K,'255,120,30',.05+.07*pulse(f),.5);
 c.lineCap='round';const[x,y,rx,ry]=m.F;for(let i=0;i<3;i++){const a0=th+i*TAU/3;for(let k=0;k<10;k++){c.strokeStyle=`rgba(${120+k*13},${200+k*5},255,${.085*k})`;c.lineWidth=2.6;c.beginPath();c.ellipse(x,y,rx,ry,-.087,a0+k*.1,a0+(k+1)*.1);c.stroke()}}};
// 진단 표시 (좌표는 넓은 화면 기준이고, 좁은 화면은 원본 자리로 옮겨 그린다). 빛의 띠가 모터를 훑고, 오른쪽 칸에서는 항목이 차례로 밝아지며 진동 파형이 흐른다
const scan=f=>{const m=HM[mode?1:0],u=(f/5.2)%1,x=m.X[0]-20+u*(m.X[1]-m.X[0]+110),a=Math.min(1,u*6,(1-u)*6);c.save();c.beginPath();m.S.forEach(q=>{q.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath()});c.clip();
 const g=c.createLinearGradient(x-90,0,x+8,0);g.addColorStop(0,'rgba(60,190,255,0)');g.addColorStop(.88,`rgba(90,210,255,${.34*a})`);g.addColorStop(.95,`rgba(215,248,255,${.9*a})`);g.addColorStop(1,'rgba(120,220,255,0)');c.fillStyle=g;c.fillRect(m.X[0]-20,60,m.X[1]-m.X[0]+40,340);c.restore()};
const motor=f=>{lit();scan(f);holo(f)};
const HB=x=>{x=(x%1+1)%1;return .16*Math.sin(x*TAU*3)+.12*Math.sin(x*TAU*7+1)+1.0*Math.exp(-(((x-.62)/.018)**2))-.55*Math.exp(-(((x-.665)/.02)**2))};
const check=f=>{lit();if(mode)c.translate(-1174,100);const k=Math.floor(f/1.3)%4,e=Math.sin((f/1.3%1)*Math.PI),y=[108,137.5,166,195][k];
 c.fillStyle=`rgba(90,190,255,${.26*e})`;c.beginPath();[[1354,y-13],[1604,y+7],[1604,y+35],[1354,y+15]].forEach(p=>c.lineTo(...p));c.closePath();c.fill();glow(1371,y+1,24,'70,255,160',.55*e);
 c.lineJoin='round';const h=(f*.32)%1;for(let i=0;i<120;i++){const u=i/120,w=(i+1)/120,d=((h-u)%1+1)%1,X=1362+u*236,X2=1362+w*236,Y=v=>247+v*10-17*HB(v*1.5-(v>h?.37:0)-Math.floor(f*.32)*.29);if(d>.94)continue;c.strokeStyle=`rgba(130,225,255,${.25+.75*(1-d)**1.5})`;c.lineWidth=mode?3:1.8;c.beginPath();c.moveTo(X,Y(u));c.lineTo(X2,Y(w));c.stroke()}
 const q=247+h*10-17*HB(h*1.5-Math.floor(f*.32)*.29);glow(1362+h*236,q,11,'200,245,255',.9)};
// 로봇: 귀, 팔꿈치, 무릎, 발목 순서로 전류가 내려간다
const head=f=>{lit();glow(1187,253,44,'80,200,255',.12+.5*beat(f,0));glow(1146,300,46,'60,180,255',.12+.06*pulse(f))};
const leg=f=>{lit();const th=spin(f);glow(1221,489,32,'90,200,255',.10+.7*beat(f,.18));glow(1244,550,36,'90,200,255',.10+.7*beat(f,.36));
 // 회전자 자석판: 한 전기 주기를 36장으로 나눈 그림을 이어 붙여 돌린다
 if(ROT.complete&&ROT.naturalWidth){const u=((AFW*f*5/TAU)%1+1)%1*36,i=Math.floor(u),fr=k=>{k%=36;c.drawImage(ROT,k%9*84+2,Math.floor(k/9)*96+2,80,92,1386,500,80,92)};c.save();c.globalCompositeOperation='source-over';
  // 고정자 바깥으로 드러난 초승달 부분에만 그린다. 고정자까지 덮으면 매번 다시 그려져 들썩거려 보인다
  c.beginPath();c.ellipse(1423.5,546,38,42.5,0,0,TAU);c.clip();c.beginPath();c.rect(1380,490,95,112);c.ellipse(1405.5,546,40.6,45.6,0,0,TAU);c.clip('evenodd');fr(i);c.globalAlpha=u-i;fr(i+1);c.restore()}
 // 고정자 코일은 제자리에 있고, 빛(회전 자계)이 회전자와 같은 방향, 같은 기계 각속도로 돈다.
 // 상전류를 그대로 밝기로 쓰면 12슬롯 10극에서는 눈에 거꾸로 도는 것처럼 보여서 쓰지 않는다
 COIL.forEach(([o,n],k)=>{const v=Math.cos(k*Math.PI/6+AFW*f),a=.06+.60*v*v;c.beginPath();o.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();n.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.globalCompositeOperation='source-over';c.fillStyle=`rgba(26,14,10,${.46*(1-v*v)})`;c.fill('evenodd');lit();c.fillStyle=`rgba(255,150,60,${a})`;c.fill('evenodd')});
 glow(1400,546,64,'255,130,40',.08,.7);};
const ankle=f=>{lit();glow(1307,774,30,'80,190,255',.10+.6*beat(f,.68))};
// 큰 그림은 그대로 두고, 움직이는 곳만 작은 조각으로 얹는다. 그래야 큰 화면에서도 가볍게 돈다
// [x, y, 폭, 높이, 몇 번에 한 번 그릴지, 그리는 법]. 조각끼리 겹치면 안 된다
// 넓은 화면은 화면 속 모터가 오른쪽(+232, +14)에 있고, 좁은 화면은 원본 그림 그대로 가운데에 있다
const small=()=>/-s\.jpg/.test(base.currentSrc);let mode=small();
const BASE=[[806,540,254,150,1,drive],[500,458,126,50,2,cable],[626,452,432,66,2,battery],[50,530,550,240,2,front],[990,780,90,110,4,floor],[1104,195,134,155,2,head],[1186,452,290,148,2,leg],[1270,738,74,74,2,ankle]];
const parts=()=>BASE.concat(mode?[[478,84,372,296,2,motor],[176,184,262,190,2,check]]:[[708,78,398,300,2,motor],[1350,84,262,190,2,check]]);
let PART=parts();
const dim=()=>{[W,H,X0]=mode?[1672,975,0]:[2500,896,414]};dim();
const box=document.createElement('div');box.className='fx';box.setAttribute('aria-hidden','true');
// 좁은 화면은 그림이 작아서 판 하나에 다 그린다. 작은 글씨에 조각 이음새가 보이지 않게 하려는 것이다
let TILE=[],one=null;const build=()=>{box.textContent='';if(mode){one=document.createElement('canvas');box.append(one);const x=one.getContext('2d',{alpha:false});TILE=PART.map(()=>({k:null,x,b:document.createElement('canvas')}));return}one=null;TILE=PART.map(()=>{const k=document.createElement('canvas');box.append(k);return{k,x:k.getContext('2d',{alpha:false}),b:document.createElement('canvas')}})};build();
// 화면 크기에 맞춰 조각마다 바탕 그림을 잘라 둔다. 화면 점에 딱 맞춰야 이음새가 안 보인다
let size='',S=1;
const fit=()=>{const r=base.getBoundingClientRect(),D=devicePixelRatio||1,key=[r.width,r.height,r.left,(r.top+scrollY)%1,D]+'';if(!r.width||key==size)return false;size=key;
 // 브라우저가 그림을 그리는 자리: 상자를 화면 점에 맞춘 뒤, 넘치는 쪽을 object-position 비율로 자른다
 const L=r.left*D,O=(r.top+scrollY)*D,x0=Math.round(L),y0=Math.round(O),iw=Math.round(L+r.width*D)-x0,ih=Math.round(O+r.height*D)-y0,pos=getComputedStyle(base).objectPosition.split(' ').map(v=>parseFloat(v)/100);
 S=Math.max(iw/W,ih/H);const gx=x0+(iw-W*S)*pos[0]+X0*S,gy=y0+(ih-H*S)*pos[1]+Y0*S;
 if(one){one.width=iw;one.height=ih;one.style.cssText='left:0;top:0;width:100%;height:100%';const o=one.getContext('2d',{alpha:false});o.imageSmoothingQuality='high';o.drawImage(base,gx-x0,gy-y0-Y0*S,W*S,H*S)}
 PART.forEach(([x,y,w,h],i)=>{const T=TILE[i],px=Math.round(gx+x*S),py=Math.round(gy+y*S),pw=Math.round(w*S),ph=Math.round(h*S);
  T.ox=px-gx;T.oy=py-gy;T.b.width=pw;T.b.height=ph;T.dx=T.dy=0;if(one){T.dx=px-x0;T.dy=py-y0;T.b.getContext('2d',{alpha:false}).drawImage(one,-T.dx,-T.dy);return}
  T.k.width=pw;T.k.height=ph;T.k.style.cssText=`left:${(px-L)/D}px;top:${(py-O)/D}px;width:${pw/D}px;height:${ph/D}px`;
  const g=T.b.getContext('2d',{alpha:false});g.imageSmoothingQuality=S<1?'high':'low';g.drawImage(base,-T.ox-X0*S,-T.oy-Y0*S,W*S,H*S)});return true};
let turn=0;
function draw(f,all){PART.forEach(([,,,,every,fn],i)=>{if(!all&&(turn+i)%every)return;const T=TILE[i];c=T.x;c.save();c.setTransform(1,0,0,1,T.dx,T.dy);if(one){c.beginPath();c.rect(0,0,T.b.width,T.b.height);c.clip()}c.globalAlpha=1;c.globalCompositeOperation='source-over';c.drawImage(T.b,0,0);c.setTransform(S,0,0,S,T.dx-T.ox,T.dy-T.oy);fn(f);c.restore()});turn++}
const ready=i=>i.complete&&i.naturalWidth?Promise.resolve():new Promise((ok,no)=>{i.onload=ok;i.onerror=no});
ready(base).then(()=>{
 if(mode!=small()){mode=!mode;PART=parts();dim();build()}
 // 기기에서 애니메이션을 꺼 두었으면 멈춘 채 시작한다. 재생이나 멈춤을 누르면 그 선택을 기억한다
 let on=!matchMedia('(prefers-reduced-motion:reduce)').matches;try{const m=localStorage.getItem('heroMotion');if(m)on=m=='on'}catch(e){}
 let vis=true,id=0,last=0,f=1.2;
 const tick=n=>{id=0;if(!on||!vis)return;if(n-last>11){f+=Math.min(n-last,60)/1000;last=n;draw(f)}id=requestAnimationFrame(tick)};
 const go=()=>{if(on&&vis&&!id){last=performance.now();id=requestAnimationFrame(tick)}};
 const bt=document.createElement('button');bt.type='button';bt.className='mv';
 const lab=()=>{bt.setAttribute('aria-label',on?'배경 움직임 멈추기':'배경 움직임 재생');bt.innerHTML=on?'<svg viewBox="0 0 16 16"><path d="M4 3h3v10H4zM9 3h3v10H9z"/></svg>':'<svg viewBox="0 0 16 16"><path d="M5 3l8 5-8 5z"/></svg>재생';bt.classList.toggle('w',!on)};
 bt.onclick=()=>{on=!on;try{localStorage.setItem('heroMotion',on?'on':'off')}catch(e){}lab();go()};lab();
 const nar=matchMedia('(max-width:1099px)'),place=()=>(nar.matches?pic:document.querySelector('.hero .btns')).append(bt);place();nar.addEventListener('change',place);
 base.after(box);fit();draw(f,true);addEventListener('resize',()=>{if(fit())draw(f,true)});
 base.addEventListener('load',()=>{if(mode!=small()){mode=!mode;PART=parts();dim();build()}size='';if(fit())draw(f,true)});
 new IntersectionObserver(e=>{vis=e[0].isIntersecting;go()}).observe(pic);go();
 if(window.__t)window.__t.draw=x=>{on=false;f=x;draw(x,true)};
}).catch(()=>{});
})();
