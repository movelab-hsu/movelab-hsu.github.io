// 첫 화면 빛: 그림(hero-v3.jpg)은 그대로 두고 그 위에서 모터가 돌고, 전류와 배터리 빛이 흐른다.
// 불러오지 못하면 움직이지 않는 그림이 그대로 보인다. 좌표는 그림 크기(1774 x 887) 기준이다.
(()=>{
const pic=document.querySelector('.pic');if(!pic)return;
const W=1774,H=887,TAU=Math.PI*2,base=pic.querySelector('img'),wind=new Image();
let c=null; // 지금 그리는 조각
// 빛 번짐은 색마다 한 번만 그려 두고 크기와 밝기만 바꿔 찍는다 (매번 새로 만들면 느리다)
const SP={},sprite=col=>SP[col]||(SP[col]=(()=>{const k=document.createElement('canvas'),x=k.getContext('2d');k.width=k.height=128;const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,`rgba(${col},1)`);g.addColorStop(.35,`rgba(${col},.42)`);g.addColorStop(1,`rgba(${col},0)`);x.fillStyle=g;x.fillRect(0,0,128,128);return k})());
const glow=(x,y,r,col,a,sx=1)=>{if(a<=.004)return;c.globalAlpha=Math.min(1,a);c.drawImage(sprite(col),x-r*sx,y-r,2*r*sx,2*r);c.globalAlpha=1};
// 꺾은선 위의 점: 길이 비율 u(0~1)
const track=P=>{const d=[0];for(let i=1;i<P.length;i++)d.push(d[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const T=d[d.length-1];
 return{T,at(u){u=Math.min(1,Math.max(0,u))*T;let i=1;while(i<d.length-1&&d[i]<u)i++;const k=(u-d[i-1])/(d[i]-d[i-1]);return[P[i-1][0]+(P[i][0]-P[i-1][0])*k,P[i-1][1]+(P[i][1]-P[i-1][1])*k]}}};
// 선을 따라 꼬리를 끌며 흐르는 빛
const flow=(t,u,len,w,col,a)=>{const n=14;c.lineCap='round';for(let i=0;i<n;i++){const k=i/n,p=u-len*(1-k),q=u-len*(1-(i+1)/n);if(q<=0||p>=1)continue;const A=t.at(p),B=t.at(q),e=Math.min(1,Math.min(q,1-p)*8);c.strokeStyle=`rgba(${col},${a*k*k*e})`;c.lineWidth=w;c.beginPath();c.moveTo(A[0],A[1]);c.lineTo(B[0],B[1]);c.stroke()}};
const HV=[track([[641,422],[690,429],[735,444],[788,463],[826,477],[855,482]]),track([[668,431],[700,436],[740,453],[790,471],[828,480],[855,485]])];
const FEED=track([[855,484],[900,487],[960,492],[1024,492]]);
const BAR=track([[113,482],[128,496],[160,506],[250,518],[400,523],[500,519],[596,505]]);
const FOG=track([[386,575],[515,576],[532,584],[560,622],[590,674]]);
const CELL=[[516,406],[964,370],[1118,388],[1118,407],[868,444]];
// 모터: 앞뒤 테두리 원호. 각도 0은 위, 파이는 아래
const arc=(C,U,V)=>p=>[C[0]+Math.cos(p)*U[0]+Math.sin(p)*V[0],C[1]+Math.cos(p)*U[1]+Math.sin(p)*V[1]];
const A1=arc([1032.5,546],[-10,-51],[20,1]),A2=arc([1042.5,546.5],[-6.5,-50.5],[26,-3]);          // 권선
const R2=arc([1074.5,541],[-1.5,-51],[22,0]);                                                     // 주황 고리 끝
const S1=arc([922,560],[-4,-20],[5,0]),S2=arc([944,556],[-4,-21],[6,0]);                          // 회전축
const K1=arc([1433,556],[4,-25],[14,1]),K2=arc([1441,557],[5,-26],[14,1]);                        // 무릎 모터 권선
const quad=(f,g,a,b)=>{c.beginPath();for(let i=0;i<=4;i++)c.lineTo(...f(a+(b-a)*i/4));for(let i=4;i>=0;i--)c.lineTo(...g(a+(b-a)*i/4));c.closePath();c.fill()};
// 돌아가는 원통의 줄무늬: n개가 한 바퀴를 채운다
const slots=(f,g,n,th,wd,dark,lite)=>{for(let i=0;i<n;i++){const p=((i/n*TAU+th)%TAU+TAU)%TAU;if(p>=Math.PI)continue;const s=Math.sin(p),e=Math.min(1,s*3);if(s<.06)continue;
 if(dark){c.fillStyle=`rgba(${dark},${.85*e})`;quad(f,g,p-wd,p+wd)}
 c.fillStyle=`rgba(${lite},${(.35+.6*s)*e})`;quad(f,g,p+wd*1.25,p+wd*2.5)}};
// 돌아가는 자기장: 밝은 띠 세 개가 돈다
const field=(f,g,th,col,a)=>{for(let i=0;i<4;i++){const p0=((i/4*TAU+th)%TAU+TAU)%TAU;for(let k=-5;k<=5;k++){const p=p0+k*.07;if(p<=0.05||p>=Math.PI-.05)continue;c.fillStyle=`rgba(${col},${a*(1-Math.abs(k)/6)*Math.min(1,Math.sin(p)*2)})`;quad(f,g,p-.036,p+.036)}}};
const beat=(f,d)=>{const x=((f*.42-d)%1+1)%1;return Math.exp(-x*6)*Math.min(1,x*18)};
const spin=f=>f*1.8,pulse=f=>.5+.5*Math.sin(f*2.1);
const lit=()=>{c.globalCompositeOperation='lighter'};
const battery=f=>{lit();c.save();c.beginPath();CELL.forEach(p=>c.lineTo(...p));c.closePath();c.clip();
 for(let i=0;i<2;i++){const u=(f*.34+i*.5)%1,x=430+u*860,g=c.createLinearGradient(x-150,0,x+34,30),a=.62*Math.min(1,(1-u)*5);g.addColorStop(0,'rgba(20,120,255,0)');g.addColorStop(.8,`rgba(50,170,255,${a})`);g.addColorStop(.93,`rgba(150,225,255,${a})`);g.addColorStop(1,'rgba(120,220,255,0)');c.fillStyle=g;c.fillRect(500,360,640,100)}c.restore()};
const drive=f=>{const th=spin(f),pu=pulse(f);
 c.drawImage(wind,1005,480);slots(A1,A2,26,th,.052,'22,12,10','255,176,112');slots(S1,S2,7,th,.13,'20,30,46','225,238,255');
 battery(f);field(A1,R2,th,'255,120,30',.34);glow(1056,545,92,'255,120,30',.34+.16*pu,.72);glow(1060,540,40,'255,190,110',.26+.14*pu,.6);
 // 고전압 케이블을 지나 모터로 가는 전류
 for(let i=0;i<3;i++){const u=(f*.55+i/3)%1;HV.forEach((t,j)=>{const v=(u+j*.16)%1,p=t.at(v),a=Math.sin(v*Math.PI);flow(t,v,.22,5,'255,205,130',.8);glow(p[0],p[1],15,'255,215,150',.85*a)});
  const w=(f*.8+i/3)%1,q=FEED.at(w);glow(q[0],q[1],11,'255,170,80',.6*Math.sin(w*Math.PI))}};
const front=f=>{lit();const pu=pulse(f);flow(BAR,(f*.30)%1.25,.24,5,'190,235,255',.75);flow(FOG,(f*.30+.55)%1.25,.4,4,'170,225,255',.7);glow(520,528,95,'70,160,255',.16+.10*pu,1.1);glow(122,490,58,'70,160,255',.14+.08*pu)};
const floor=f=>{lit();const pu=pulse(f);glow(1070,714,66,'255,120,40',.12+.08*pu,.3);glow(906,720,60,'255,120,40',.08+.05*pu,.25)};
// 로봇: 귀, 팔꿈치, 무릎, 발목 순서로 전류가 내려간다
const head=f=>{lit();glow(1316,265,48,'80,200,255',.12+.5*beat(f,0));glow(1248,306,60,'60,180,255',.12+.06*pulse(f))};
const knee=f=>{lit();const th=spin(f),kb=beat(f,.36);glow(1324,513,34,'90,200,255',.12+.7*beat(f,.18));field(K1,K2,-th*.9,'255,140,50',.75);
 c.lineCap='round';for(let i=0;i<2;i++){const a0=th*1.2+i*Math.PI;for(let k=0;k<10;k++){c.strokeStyle=`rgba(255,${170+k*7},${90+k*12},${.09*k})`;c.lineWidth=3.2;c.beginPath();c.ellipse(1361,553,10.5,12,0,a0+k*.11,a0+(k+1)*.11);c.stroke()}}
 glow(1361,553,44,'255,130,40',.30+.45*kb);glow(1444,556,48,'255,130,40',.26+.40*kb,.7);
 // 무릎 모터의 전류 불꽃
 if(kb>.12){const n=Math.floor(f*18);c.lineWidth=1.3;c.strokeStyle=`rgba(190,230,255,${Math.min(.9,kb*1.3)})`;for(let i=0;i<3;i++){let x=1374,y=553;c.beginPath();c.moveTo(x,y);for(let k=1;k<=6;k++){const r=Math.sin(n*12.9+i*78.2+k*37.7)*43758.5;x=1374+k*10.5;y=553+(i-1)*9*Math.sin(k/6*Math.PI)+((r-Math.floor(r))-.5)*13;c.lineTo(x,y)}c.stroke()}}};
const ankle=f=>{lit();glow(1419,741,28,'80,190,255',.10+.6*beat(f,.54));glow(1442,724,26,'80,190,255',.10+.6*beat(f,.54))};
// 큰 그림은 그대로 두고, 움직이는 곳만 작은 조각으로 얹는다. 그래야 큰 화면에서도 가볍게 돈다
// [x, y, 폭, 높이, 몇 번에 한 번 그릴지, 그리는 법]. 조각끼리 겹치면 안 된다
const PART=[[628,362,502,284,1,drive],[512,362,116,68,2,battery],[60,430,568,256,2,front],[880,646,214,136,4,floor],[1186,215,180,154,2,head],[1288,476,205,130,2,knee],[1390,694,82,78,2,ankle]];
const box=document.createElement('div');box.className='fx';box.setAttribute('aria-hidden','true');
const TILE=PART.map(()=>{const k=document.createElement('canvas');box.append(k);return{k,x:k.getContext('2d',{alpha:false}),b:document.createElement('canvas')}});
// 화면 크기에 맞춰 조각마다 바탕 그림을 잘라 둔다. 화면 점에 딱 맞춰야 이음새가 안 보인다
let size='',S=1;
const fit=()=>{const r=base.getBoundingClientRect(),D=devicePixelRatio||1,key=[r.width,r.height,r.left,(r.top+scrollY)%1,D]+'';if(!r.width||key==size)return false;size=key;
 // 브라우저가 그림을 그리는 자리: 상자를 화면 점에 맞춘 뒤, 넘치는 쪽을 object-position 비율로 자른다
 const L=r.left*D,O=(r.top+scrollY)*D,x0=Math.round(L),y0=Math.round(O),iw=Math.round(L+r.width*D)-x0,ih=Math.round(O+r.height*D)-y0,pos=getComputedStyle(base).objectPosition.split(' ').map(v=>parseFloat(v)/100);
 S=Math.max(iw/W,ih/H);const gx=x0+(iw-W*S)*pos[0],gy=y0+(ih-H*S)*pos[1];
 PART.forEach(([x,y,w,h],i)=>{const T=TILE[i],px=Math.round(gx+x*S),py=Math.round(gy+y*S),pw=Math.round(w*S),ph=Math.round(h*S);
  T.ox=px-gx;T.oy=py-gy;T.k.width=T.b.width=pw;T.k.height=T.b.height=ph;T.k.style.cssText=`left:${(px-L)/D}px;top:${(py-O)/D}px;width:${pw/D}px;height:${ph/D}px`;
  const g=T.b.getContext('2d',{alpha:false});g.imageSmoothingQuality=S<1?'medium':'low';g.drawImage(base,-T.ox,-T.oy,W*S,H*S)});return true};
let turn=0;
function draw(f,all){PART.forEach(([,,,,every,fn],i)=>{if(!all&&(turn+i)%every)return;const T=TILE[i];c=T.x;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.drawImage(T.b,0,0);c.setTransform(S,0,0,S,-T.ox,-T.oy);fn(f)});turn++}
const ready=i=>i.complete&&i.naturalWidth?Promise.resolve():new Promise((ok,no)=>{i.onload=ok;i.onerror=no});
wind.src='img/winding.webp';
Promise.all([ready(base),ready(wind)]).then(()=>{
 // 기기에서 애니메이션을 꺼 두었으면 멈춘 채 시작한다. 재생이나 멈춤을 누르면 그 선택을 기억한다
 let on=!matchMedia('(prefers-reduced-motion:reduce)').matches;try{const m=localStorage.getItem('heroMotion');if(m)on=m=='on'}catch(e){}
 let vis=true,id=0,last=0,f=1.2;
 const tick=n=>{id=0;if(!on||!vis)return;if(n-last>11){f+=Math.min(n-last,60)/1000;last=n;draw(f)}id=requestAnimationFrame(tick)};
 const go=()=>{if(on&&vis&&!id){last=performance.now();id=requestAnimationFrame(tick)}};
 const bt=document.createElement('button');bt.type='button';bt.className='mv';
 const lab=()=>{bt.setAttribute('aria-label',on?'배경 움직임 멈추기':'배경 움직임 재생');bt.innerHTML=on?'<svg viewBox="0 0 16 16"><path d="M4 3h3v10H4zM9 3h3v10H9z"/></svg>':'<svg viewBox="0 0 16 16"><path d="M5 3l8 5-8 5z"/></svg>재생';bt.classList.toggle('w',!on)};
 bt.onclick=()=>{on=!on;try{localStorage.setItem('heroMotion',on?'on':'off')}catch(e){}lab();go()};lab();
 const nar=matchMedia('(max-width:640px)'),place=()=>(nar.matches?pic:document.querySelector('.hero .btns')).append(bt);place();nar.addEventListener('change',place);
 base.after(box);fit();draw(f,true);addEventListener('resize',()=>{if(fit())draw(f,true)});
 new IntersectionObserver(e=>{vis=e[0].isIntersecting;go()}).observe(pic);go();
 if(window.__t)window.__t.draw=x=>{on=false;f=x;draw(x,true)};
}).catch(()=>{});
})();
