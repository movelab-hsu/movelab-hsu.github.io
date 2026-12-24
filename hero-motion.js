// 첫 화면 장면: 차가 들어오고, 로봇이 다가가 모터를 고치고, 차가 떠나고, 다음 차가 온다.
// 그림 조각은 img/scene/ 에 있다. 불러오지 못하면 원래 그림(hero-v2.jpg)이 그대로 보인다.
(()=>{
const pic=document.querySelector('.pic');if(!pic)return;
const STORY=false; // true로 바꾸면 차가 오가고 로봇이 수리하는 장면이 반복된다. false면 빛만 움직인다
const W=1774,H=887,cv=document.createElement('canvas'),c=cv.getContext('2d');if(!c)return;
cv.width=W;cv.height=H;cv.setAttribute('aria-hidden','true');
// 조각: [파일, x, y]
const L={shadow: [65, 512], shade: [65, 512], car: [135, 302], head: [1150, 222], legs: [1221, 446], body: [1210, 289], near: [1039, 498], far: [1060, 413]};
const VP=[2500,296],TAU=Math.PI*2,rad=Math.PI/180;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lp=(a,b,x)=>a+(b-a)*x;
const io=x=>(x=cl(x),x*x*x*(x*(x*6-15)+10)),seg=(t,a,b)=>io((t-a)/(b-a));
// 시간표(초)
const LOOP=16,GO=11.6;
// 차 위치: 소실점 기준 배율. 1이면 작업 자리
const arrive=t=>{const x=cl(t/3.6);return .27+.73*(1-Math.pow(1-x,3))};
const leave=t=>{const x=cl((t-GO)/3);return 1+1.75*x*x*(.35+.65*x)};
const I={};
const load=(n,s)=>new Promise((ok,no)=>{const m=new Image();m.onload=()=>{I[n]=m;ok()};m.onerror=no;m.src=s});
const put=n=>c.drawImage(I[n],L[n][0],L[n][1]);
const spin=(x,y,a)=>{c.translate(x,y);c.rotate(a);c.translate(-x,-y)};
const glow=(x,y,r,col,a,sx=1)=>{if(a<=.003)return;c.save();c.translate(x,y);c.scale(sx,1);const g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(.35,`rgba(${col},${a*.42})`);g.addColorStop(1,`rgba(${col},0)`);c.fillStyle=g;c.fillRect(-r,-r,2*r,2*r);c.restore()};
const rim=(x,y,k,s,v)=>{ // 바퀴: 차가 움직인 만큼 구르고, 빠르면 흐려진다
 const a=-Math.log(s)*16,b=cl((v-.10)/.5);
 for(const[n,o]of[['rim',1],['rimblur',b*.92]]){if(o<=0)continue;c.save();c.globalAlpha=o*c.globalAlpha;c.translate(x,y);c.scale(85/128*k,107/128*k);if(n=='rim')c.rotate(a);c.drawImage(I[n],-128,-128);c.restore()}};
const path=(P,u)=>{let T=0,d=[];for(let i=1;i<P.length;i++)d.push(Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1])),T+=d[i-1];u*=T;for(let i=0;i<d.length;i++){if(u<=d[i])return[lp(P[i][0],P[i+1][0],u/d[i]),lp(P[i][1],P[i+1][1],u/d[i])];u-=d[i]}return P[P.length-1]};
const CAB=[[1062,462],[1010,474],[962,482],[985,494],[1012,508],[1022,530]];
function car(s,v,q,f,lamp){ // q: 전류 시험 정도, f: 효과 시간
 c.save();c.translate(VP[0],VP[1]);c.scale(s,s);c.translate(-VP[0],-VP[1]);
 const e=cl((s-.985)/.015);if(e<1)put('shade');if(e>0){c.globalAlpha=e;put('shadow');c.globalAlpha=1}put('car');
 if(Math.abs(s-1)>.0005){c.save();c.beginPath();c.rect(0,0,1400,H);c.clip();rim(1308,471,.74,s,v);c.restore();rim(706,638,1,s,v)}
 c.globalCompositeOperation='lighter';
 const br=.10+.05*Math.sin(f*1.7)+lamp;
 glow(440,551,120,'90,170,255',br*1.3,1.5);glow(164,499,80,'90,170,255',br,1.1);
 if(q>0){
  // 배터리 위로 흐르는 빛
  c.save();c.beginPath();c.moveTo(540,424);c.lineTo(960,376);c.lineTo(1148,404);c.lineTo(818,470);c.closePath();c.clip();
  for(let i=0;i<2;i++){const u=(f*.42+i*.5)%1,x=lp(470,1260,u),g=c.createLinearGradient(x-110,0,x+30,24);g.addColorStop(0,'rgba(40,150,255,0)');g.addColorStop(.8,`rgba(70,190,255,${.5*q})`);g.addColorStop(1,'rgba(120,220,255,0)');c.fillStyle=g;c.fillRect(500,360,700,120)}
  c.restore();
  for(let i=0;i<4;i++){const u=(f*.7+i/4)%1,p=path(CAB,u);glow(p[0],p[1],17,'255,190,90',.95*q*Math.sin(u*Math.PI))}
  const z=q*(.72+.28*Math.sin(f*9));glow(1024,548,105,'255,120,30',.62*z,.75);glow(1030,556,46,'255,200,120',.55*z,.6);glow(1034,830,60,'255,110,30',.28*z,.3);
  // 돌아가는 축
  for(let i=0;i<3;i++){const u=(f*2.2+i/3)%1;glow(lp(836,868,.5),lp(568,596,u),9,'220,240,255',.75*q*Math.sin(u*Math.PI),2.6)}
 }
 c.restore()}
// 무릎 모터 확대: 6슬롯 고정자와 4극 회전자
function lens(x,y,R,a,f){
 if(a<=.01)return;c.save();c.globalAlpha=a;
 const kx=1312,ky=580,an=Math.atan2(ky-y,kx-x);
 c.strokeStyle='rgba(150,215,255,.9)';c.lineWidth=2;c.beginPath();c.arc(kx,ky,31,0,TAU);c.stroke();
 c.beginPath();c.moveTo(kx+31*Math.cos(an+Math.PI),ky+31*Math.sin(an+Math.PI));c.lineTo(x+(R+9)*Math.cos(an),y+(R+9)*Math.sin(an));c.stroke();
 c.translate(x,y);const e=lp(.82,1,a);c.scale(e,e);
 c.shadowColor='rgba(80,180,255,.8)';c.shadowBlur=26;c.fillStyle='#061a33';c.beginPath();c.arc(0,0,R+7,0,TAU);c.fill();c.shadowBlur=0;c.strokeStyle='rgba(170,225,255,.95)';c.lineWidth=2.5;c.stroke();
 let g=c.createLinearGradient(-R,-R,R,R);g.addColorStop(0,'#e4edf6');g.addColorStop(.45,'#8fa3b8');g.addColorStop(1,'#4c6078');
 const th=f*2.6;
 // 고정자
 c.fillStyle=g;c.beginPath();c.arc(0,0,R,0,TAU);c.arc(0,0,R*.80,0,TAU,true);c.fill();
 for(let i=0;i<6;i++){c.save();c.rotate(i*TAU/6-Math.PI/2);
  // 코일: 상마다 번갈아 밝아진다
  const I0=Math.cos(2*th-(i%3)*TAU/3),l=.5+.5*Math.abs(I0);
  for(const s of[-1,1]){c.fillStyle=`rgb(${lp(150,255,l)|0},${lp(70,150,l)|0},${lp(20,50,l)|0})`;c.beginPath();c.roundRect(R*.55,s>0?R*.105:-R*.255,R*.235,R*.15,3);c.fill();c.strokeStyle='rgba(60,20,0,.55)';c.lineWidth=1;for(let k=1;k<4;k++){c.beginPath();c.moveTo(R*(.55+.235*k/4),s*R*.11);c.lineTo(R*(.55+.235*k/4),s*R*.25);c.stroke()}}
  c.globalCompositeOperation='lighter';glow(R*.67,0,R*.34,'255,130,40',.55*Math.pow(Math.abs(I0),2));c.globalCompositeOperation='source-over';
  c.fillStyle='#b4c3d3';c.fillRect(R*.5,-R*.09,R*.34,R*.18);
  c.beginPath();c.arc(0,0,R*.535,-.40,.40);c.arc(0,0,R*.475,.43,-.43,true);c.closePath();c.fill();
  c.restore()}
 // 회전자
 c.save();c.rotate(th);
 c.fillStyle='#22344a';c.beginPath();c.arc(0,0,R*.445,0,TAU);c.fill();
 for(let i=0;i<4;i++){c.save();c.rotate(i*TAU/4);c.fillStyle=i%2?'#e9f2fb':'#2f8be6';c.beginPath();c.arc(0,0,R*.445,-.62,.62);c.arc(0,0,R*.335,.62,-.62,true);c.closePath();c.fill();c.restore()}
 g=c.createRadialGradient(-R*.05,-R*.05,1,0,0,R*.16);g.addColorStop(0,'#f4f9ff');g.addColorStop(1,'#7d90a5');c.fillStyle=g;c.beginPath();c.arc(0,0,R*.15,0,TAU);c.fill();c.fillStyle='#33475e';c.fillRect(-R*.035,-R*.15,R*.07,R*.10);
 c.restore();c.restore()}
let mob=false;
function draw(t,f){
 // t: 이야기 시간(0~LOOP), f: 효과 시간
 const tt=((t%LOOP)+LOOP)%LOOP;
 const lean=1-seg(tt,3.0,5.0)+seg(tt,10.1,11.5);               // 1 뒤로, 0 작업 자세
 const work=seg(tt,4.8,5.3)*(1-seg(tt,8.4,8.8));
 const test=seg(tt,8.2,9.0)*(1-seg(tt,11.2,12.2));
 const zoom=seg(tt,2.6,3.5)*(1-seg(tt,8.0,8.7));
 c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.drawImage(I.plate,0,0);
 // 다음 차는 앞차가 빠지는 동안 이미 들어오기 시작한다
 const d=.02;
 if(tt<GO){const s=arrive(tt);car(s,Math.log(arrive(tt+d)/s)/d,test,f,.22*seg(tt,8.6,9.4)+.25*(1-seg(tt,2.2,3.6)))}
 else{const s=leave(tt);if(s<2.6)car(s,Math.log(leave(tt+d)/s)/d,test,f,.35)}
 // 로봇
 const still=STORY?1:0,br=still*Math.sin(f*1.5)*.35,wk=work*Math.sin(f*7)*1.1,B=(lean*7.5+br*(.4+lean*.6))*rad;
 const near=(lean*30+work*Math.sin(f*3.1)*.7)*rad,far=(lean*17+wk)*rad;
 // 고개: 오는 차와 가는 차를 바라본다
 const look=lean*7+still*(1-lean)*Math.sin(f*.9)*1.4-seg(tt,GO,GO+1.4)*9+seg(tt,GO+2.4,LOOP)*9;
 const up=()=>spin(1452,508,B);
 c.save();up();spin(1226,440,far);put('far');
 if(work>0){c.globalCompositeOperation='lighter';const k=.5+.5*Math.sin(f*31)*Math.sin(f*17);glow(1071,553,30+22*k,'150,215,255',work*(.35+.65*k));c.strokeStyle=`rgba(200,235,255,${work*k})`;c.lineWidth=1.4;for(let i=0;i<5;i++){const a=(Math.floor(f*14)*2.4+i*1.35)%TAU,r=12+((i*7+Math.floor(f*14)*5)%17);c.beginPath();c.moveTo(1071+4*Math.cos(a),553+4*Math.sin(a));c.lineTo(1071+r*Math.cos(a),553+r*Math.sin(a));c.stroke()}}
 c.restore();
 put('legs');
 c.save();up();put('body');c.save();spin(1272,322,look*rad);put('head');c.globalCompositeOperation='lighter';glow(1190,324,70,'60,190,255',.16+.08*Math.sin(f*2.2));c.restore();
 spin(1270,528,near);put('near');c.restore();
 // 무릎 모터 빛
 c.save();c.globalCompositeOperation='lighter';glow(1312,580,44,'90,190,255',.25+.5*zoom*(.7+.3*Math.sin(f*6)));c.restore();
 lens(mob?1512:1650,mob?318:372,mob?112:104,zoom,f);
}
Promise.all([load('plate','img/scene/plate.jpg'),...['shade','shadow','car','far','legs','body','head','near','rim','rimblur'].map(n=>load(n,`img/scene/${n}.webp`))]).then(()=>{
 const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;let full=STORY&&!calm;
 try{if(STORY&&localStorage.getItem('heroMotion')=='on')full=true}catch(e){}
 // calm: 기기에서 애니메이션을 꺼 둔 경우 자세는 그대로 두고 빛만 움직인다
 let on=true,t=full?5.4:9.6,f=0,last=0,vis=true,id=0;
 const nar=matchMedia('(max-width:640px)');mob=nar.matches;
 const dr=()=>draw(t,f);
 const tick=n=>{id=0;if(!on||!vis)return;if(n-last>15){const d=Math.min(n-last,60)/1000;last=n;f+=d;if(full)t+=d;dr()}id=requestAnimationFrame(tick)};
 const go=()=>{if(on&&vis&&!id){last=performance.now();id=requestAnimationFrame(tick)}};
 const bt=document.createElement('button');bt.type='button';bt.className='mv';
 const lab=()=>{const p=on&&(full||!STORY);bt.setAttribute('aria-label',p?'배경 움직임 멈추기':'배경 움직임 재생');bt.innerHTML=p?'<svg viewBox="0 0 16 16"><path d="M4 3h3v10H4zM9 3h3v10H9z"/></svg>':'<svg viewBox="0 0 16 16"><path d="M5 3l8 5-8 5z"/></svg>재생';bt.classList.toggle('w',!p)};
 bt.onclick=()=>{if(!STORY)on=!on;else if(on&&full)on=false;else{on=full=true;try{localStorage.setItem('heroMotion','on')}catch(e){}}lab();go()};lab();
 const place=()=>{mob=nar.matches;(mob?pic:document.querySelector('.hero .btns')).append(bt)};place();nar.addEventListener('change',place);
 dr();pic.querySelector('img').after(cv);
 new IntersectionObserver(e=>{vis=e[0].isIntersecting;go()}).observe(pic);go();
 if(window.__t)window.__t.draw=(a,b=a)=>{on=false;t=a;f=b;dr()};
}).catch(()=>{});
})();
