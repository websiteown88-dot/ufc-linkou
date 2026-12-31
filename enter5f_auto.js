/* 第一版進場（5 樓自動慢速旋轉版）。獨立檔案，可以直接改。
   用法：<section class="walk" id="walk" data-base="…"><div id="ehero">封面文字</div></section> 後面接這支程式 */
(()=>{const $=q=>document.querySelector(q),host=$('#walk'),hero=$('#ehero'),BASE=host.dataset.base||'';
const st=document.createElement('style');st.textContent=".walk{--sans:var(--enter-font,\"Noto Sans TC\",sans-serif);--gut:clamp(20px,3.2vw,60px);font-family:var(--sans);text-align:left;height:480vh;background:#0c1127;color:#fff}\n.live{position:sticky;top:0;height:100vh;height:100svh;overflow:hidden}\n.live>*{position:absolute}\n#ph{inset:0;width:100%;height:100%;object-fit:cover}\n#fl{inset:0;width:100%;height:100%}\n#go{left:50%;bottom:calc(34px + env(safe-area-inset-bottom,0px));translate:-50% 0;border:0;background:#fff;color:#0a0c0f;font:700 17px/1 var(--sans);padding:18px 28px;display:none;opacity:0;visibility:hidden;transition:opacity .25s,visibility .25s;touch-action:manipulation}\n#live.touch #go{display:block}.live.end #go{opacity:1;visibility:visible}.live.on #go{opacity:0;visibility:hidden}#go:active{background:#d9dee3}\n.live video{object-fit:cover;pointer-events:none;inset:0;width:100%;height:100%;border:0;opacity:0;visibility:hidden;transition:opacity .5s,visibility .5s}\n.live.on video{opacity:1;visibility:visible}\n#tag{left:0;top:0;background:var(--red);color:#fff;font:900 24px/1 var(--sans);padding:10px 14px;white-space:nowrap;will-change:transform}\n.say{left:var(--gut);top:clamp(28px,7svh,72px);max-width:min(620px,100% - var(--gut)*2);pointer-events:none;opacity:0}\n.say h2{font-size:clamp(34px,4.6vw,72px)}.say p{margin-top:12px;max-width:26em;line-height:1.6}\n#s1,#s2{background:#0c1127;padding:22px 28px 24px;left:0;top:auto;bottom:0;max-width:none}\n#s1 h2,#s2 h2{font-size:clamp(30px,3.6vw,56px)}\n#s3{transition:visibility .2s}.live.in #s3{visibility:hidden}#s3{top:clamp(18px,3.4svh,34px)}#s3 h2{font-size:clamp(26px,2.6vw,40px)}#s3 p{margin-top:4px;font-size:15px}\n\n.say h2{line-height:1.15;font-weight:900;letter-spacing:0}.say p{font-size:17px}\n#ehero{inset:0;pointer-events:none;will-change:opacity}#ehero .btn{pointer-events:auto}\n";document.head.prepend(st);
const box=document.createElement('div');box.className='live';box.id='live';box.innerHTML="  <img id=\"ph\" src=\"@@IMG\" width=\"2000\" height=\"1137\" fetchpriority=\"high\" decoding=\"async\" alt=\"東森恩典大樓外觀，左半是夜景、右半是白天\">\n  <canvas id=\"fl\" role=\"img\" aria-label=\"鏡頭推近東森恩典大樓，上方樓層升起，露出 5 樓的健身房\"></canvas>\n  <div id=\"tag\" aria-hidden=\"true\">5 樓</div>\n  <div class=\"say\" id=\"s1\"><h2>就在這棟大樓的 5 樓</h2><p>東森恩典大樓，林口的新地標。</p></div>\n  <div class=\"say\" id=\"s2\"><h2>打開 5 樓</h2></div>\n  <div class=\"say\" id=\"s3\"><p>5 樓全區 3D 示意。</p></div>\n".replace('src="@@IMG"','src="img/hero_d.webp" onerror="this.onerror=null;this.src=\'img/hero_d.jpg\'"');box.append(hero);host.append(box);
const pm=hero.querySelector('.pn.m');if(pm)box.append(pm);
const live=$('#live'),walk=$('#walk'),fl=$('#fl'),g=fl.getContext('2d',{alpha:true}),tag=$('#tag'),S=[$('#s1'),$('#s2'),$('#s3')],still=matchMedia('(prefers-reduced-motion:reduce)').matches,touch=matchMedia('(pointer:coarse)').matches;
live.classList.toggle('touch',touch);
const N=81,DIR={w:BASE+'img/v4/fly2/',t:'img/fly_t/'},A=.4,B=.8,NEAR=touch?5:8,P5=[1009,871],BAND=[[915,884],[1103,836],[1103,857],[915,907]],OV=1.35,SPR=.027;let vel=0,idle=0,full=false;
/* 輕量模式：舊手機、慢速網路或省流量時，推近圖片只用一半、畫布縮小；捲動中發現跟不上也會自動切換 */
const nc=navigator.connection||{},slowNet=!!nc.saveData||/2g|3g/.test(nc.effectiveType||'');let light=touch&&(slowNet||(navigator.deviceMemory||8)<=3||(navigator.hardwareConcurrency||8)<=4),late=0;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sm=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)},pad=i=>String(i).padStart(2,'0');
const ein=x=>{x=clamp(x);return (x<.5?x*x:x-.25)/.75};                   // 慢慢起步，之後等速
const FR={w:[1920,1080,437],t:[810,1620,560]};                             // 畫面寬、高、第一格對應照片的高度
let SH=0,PH=0,W=0,H=0,D=1,K='',gen=0,photo=null,lead=null,end=null,blobs=[],bm=new Map(),busy=new Set(),started=false,ready=false,cur=-1,last=0,raf=0,tid=0,tw=0,th=0,dir=1;
const mkb=window.createImageBitmap?b=>createImageBitmap(b):b=>new Promise((ok,no)=>{const u=URL.createObjectURL(b),i=new Image();i.close=()=>URL.revokeObjectURL(u);i.onload=()=>ok(i);i.onerror=no;i.src=u});   // iOS 14 以前沒有 createImageBitmap
const bit=async u=>{const r=await fetch(u);if(!r.ok)throw 0;return mkb(await r.blob())};
const at=()=>clamp((cur-A)/(B-A))*(N-1);
async function load(){const my=++gen,k=K;bm.forEach(b=>b.close());bm.clear();busy.clear();blobs=[];lead=end=null;full=false;
  if(!photo)bit('img/hero_d.webp').catch(()=>bit('img/hero_d.jpg')).then(b=>{photo=b;kick()},()=>{});
  bit(`${DIR[k]}${k}in.webp`).then(b=>{if(my===gen){lead=b;kick()}},()=>{});
  const o=[];for(const s of light?[10,5,2]:[10,5,2,1])for(let i=0;i<N;i+=s)if(!o.includes(i))o.push(i);
  let q=0;const next=async()=>{while(my===gen&&q<o.length){const i=o[q++];try{const r=await fetch(`${DIR[k]}${k}${pad(i)}.webp`);if(!r.ok)continue;const b=await r.blob();if(my===gen){blobs[i]=b;fill()}}catch(e){}}};
  await Promise.all([next(),next(),next(),next()]);if(my===gen){full=true;kick()}if(my===gen)bit(`${DIR[k]}${k}end.webp`).then(b=>{if(my===gen){end=b;kick()}},()=>{})}
/* 只留附近的畫面在記憶體，另外每 10 張固定留一張，快速滑動時也有得畫 */
function fill(){const c=at(),keep=i=>i%10===0||Math.abs(i-c)<=NEAR+3;bm.forEach((b,i)=>{if(!keep(i)){b.close();bm.delete(i)}});
  while(busy.size<3){let best=-1,bd=1e9;for(let i=0;i<N;i++){if(!blobs[i]||bm.has(i)||busy.has(i))continue;const d=(i-c)*dir,near=Math.abs(i-c)<=NEAR;if(!near&&i%10)continue;const w=near?(d>=0?d:-d*1.6):100+Math.abs(d);if(w<bd){bd=w;best=i}}
    if(best<0)return;const i=best,my=gen;busy.add(i);mkb(blobs[i]).then(b=>{if(my!==gen){b.close();return}busy.delete(i);bm.set(i,b);if(Math.abs(i-at())<12)kick();fill()},()=>{if(my===gen){busy.delete(i);blobs[i]=null}})}}
/* 手機封面底部有面板時，照片往上移，5 樓才不會被蓋住；面板淡出、換成底部一條時照片下緣仍蓋得住 */
function panel(){const p=pm,s=Math.max(W/2000,H/1137);PH=p?p.offsetHeight:0;SH=PH?Math.max(0,Math.round(H/2+(P5[1]-568.5)*s+th/2+12-(H-PH))):0;$('#ph').style.transform=SH?`translateY(${-SH}px)`:''}
let WT=0,WH=1,freed=false;   // 這一段的位置和高度，尺寸改變才重量，捲動中不量
function fit(force){const w=live.clientWidth,h=live.clientHeight;WT=walk.offsetTop;WH=walk.offsetHeight;if(force!==true&&w===W&&h===H)return;W=w;H=h;D=touch?Math.min(devicePixelRatio||1,light?1.2:1.6):Math.min(devicePixelRatio||1,light?1:Math.max(1,2000/W));fl.width=Math.round(W*D);fl.height=Math.round(H*D);g.imageSmoothingQuality=touch?'medium':'high';tw=tag.offsetWidth;th=tag.offsetHeight;panel();const k=W/H<1.15?'t':'w';if(k!==K){K=k;if(started)load();if(vid){vid.remove();vid=null;ready=false}}kick()}
/* m 以畫面中心鋪滿；z 是額外倍率 */
function put(m,al,z=1,x=W/2,y=H/2){const s=Math.max(W/m.width,H/m.height)*z*D,w=m.width*s,h=m.height*s;g.globalAlpha=al;g.drawImage(m,x*D-w/2,y*D-h/2,w,h);g.globalAlpha=1}
function frames(x){const a=Math.floor(x),f=x-a;if(x>=N-1.001&&end){put(end,1);return}
  if(bm.has(a)&&(f<.01||bm.has(a+1))){put(bm.get(a),1);if(f>=.01)put(bm.get(a+1),f);return}
  let lo=-1,hi=-1;bm.forEach((_,i)=>{if(i<=x&&i>lo)lo=i;if(i>=x&&(hi<0||i<hi))hi=i});if(lo<0)lo=hi;if(hi<0)hi=lo;if(lo<0)return;put(bm.get(lo),1);if(hi>lo)put(bm.get(hi),(x-lo)/(hi-lo))}
/* 手機、電腦都一樣：3D 出現後只再停一小段就放行，手指滑了畫面就會動 */
const R0=.93,AT=.955;walk.style.height='400vh';
let bot=1e9;const goal=()=>{const y=window.pageYOffset-WT,raw=clamp(y/(WH-H)),t=raw<R0?raw*.8/R0:.8+(raw-R0)/(1-R0)*.2;bot=WH-y;return idle&&t>A&&t<B?A+Math.round((t-A)/(B-A)*(N-1))/(N-1)*(B-A):t};   // 停下來才對齊到整張，滑動中不分格
let idt=0;const moved=()=>{idle=0;clearTimeout(idt);idt=setTimeout(()=>{idle=1;kick()},160)};
function step(now){raf=0;const t=goal(),gap=now-last,dt=Math.min(50,gap||16);last=now;
  if(bot>-H){if(freed){freed=false;live.style.visibility=''}}
  else if(!freed&&cur===t){freed=true;live.style.visibility='hidden';bm.forEach((b,i)=>{if(i%10){b.close();bm.delete(i)}})}   // 離開超過一個螢幕：3D 整塊收起、釋放圖片記憶體，回來再接上
  if(bot<-60&&cur===t){bars();spin();return}   // 已經滑過這一段：看不到就不重畫，下面的方案才順
  if(!light&&gap<200){late=gap>27?late+1:Math.max(0,late-.25);if(late>8){light=true;fit(true)}}if(cur<0||still){cur=t;vel=0}if(t!==cur)dir=t>cur?1:-1;
  /* 臨界阻尼彈簧：起步、停下都有漸進，不會一格一頓，也不會衝過頭 */
  {const x=cur-t,e=Math.exp(-SPR*dt),n=(vel+SPR*x)*dt;cur=t+(x+n)*e;vel=(vel-SPR*n)*e;if(Math.abs(cur-t)<.0003&&Math.abs(vel)<.00001){cur=t;vel=0}}
  const [fw,fh,hv]=FR[K],z=ein((cur-.02)/(A-.02)),s0=Math.max(W/2000,H/1137),s1=Math.max(W/fw,H/fh)*fh/hv,s=s0*Math.pow(s1/s0,z),c=1-sm(.02,.31,cur);
  const px=W/2+(P5[0]-1000)*s0*c,py=Math.max(H/2+(P5[1]-568.5)*s0*c-SH*c,H-(1137-P5[1])*s-(PH?PH-22-(PH-80)*sm(.012,.065,cur):0)),f=sm(.315,A,cur);   // 照片下緣不離開畫面，免得露出接縫
  if(cur<A){if(photo){g.drawImage(photo,(px-P5[0]*s)*D,(py-P5[1]*s)*D,2000*s*D,1137*s*D);
      g.globalAlpha=1-f;g.beginPath();BAND.forEach(([x,y],i)=>g[i?'lineTo':'moveTo']((px+(x-P5[0])*s)*D,(py+(y-P5[1])*s)*D));g.closePath();g.fillStyle='rgba(255,40,56,.3)';g.fill();g.lineWidth=3*D;g.strokeStyle='#ff2b3d';g.stroke();g.globalAlpha=1;
      if(f>0&&lead)put(lead,f,OV*s/s1,px,py)}}
  else frames(at());
  fill();
  tag.style.transform=`translate3d(${Math.min(px+100*s+12,W-tw-10)}px,${py-th/2}px,0)`;tag.style.opacity=1-sm(.4,.46,cur);
  const eh=1-sm(.01,.07,cur);if(PH){pm.style.transform=`translate3d(0,${((PH-80)*sm(.012,.065,cur)).toFixed(1)}px,0)`;pm.style.visibility=cur<.12?'visible':'hidden'}hero.style.opacity=eh;hero.style.visibility=eh?'visible':'hidden';S[0].style.opacity=Math.min(sm(.075,.115,cur),1-sm(.18,.25,cur));S[1].style.opacity=Math.min(sm(.46,.52,cur),1-sm(.68,.74,cur));S[2].style.opacity=sm(.78,.83,cur);
  live.classList.toggle('end',cur>.79);bars();live.classList.toggle('on',ready&&cur>.795);
  spin();if(cur!==t)kick()}
const kick=()=>{raf||(raf=requestAnimationFrame(step))};
/* 手機上手指在滑時先不轉，停下來才轉，滑動才會順 */
/* 5 樓自動旋轉：推近到一半就先下載，推近播完從第一格接著轉；離開畫面就暫停。播不了時停在最後一張圖 */
let vid=null;
function mk(){if(vid||still||slowNet)return;vid=document.createElement('video');vid.muted=true;vid.loop=true;vid.playsInline=true;vid.setAttribute('muted','');vid.setAttribute('playsinline','');vid.preload='auto';vid.disablePictureInPicture=true;vid.setAttribute('aria-label','林口館 5 樓全區 3D 示意，自動慢慢旋轉一圈');vid.src=K==='t'?'video/spin5_t.mp4':'video/spin_w.mp4?v=2';const v=vid;v.addEventListener('playing',()=>{if(v===vid){ready=true;kick()}});S[2].before(v)}
function spin(){if(cur>.12&&(full||cur>.62))mk();   // 先讓推近畫面下載完，影片才不會搶網路
  if(!vid)return;const see=cur>=.795&&bot>8&&(!touch||idle)&&!document.hidden;
  if(see){if(vid.paused)vid.play().catch(()=>{})}else{if(!vid.paused)vid.pause();if(cur<.75&&vid.currentTime){ready=false;vid.currentTime=0}}}
addEventListener('touchend',()=>{if(vid&&vid.paused)spin()},{passive:true});document.addEventListener('visibilitychange',spin);
const bars=()=>{const c=document.body.classList;c.toggle('in3d',cur>.79&&bot>H*.75);c.toggle('past',cur>.045)};
/* 先讓封面出現，再載推近畫面 */
const go1=()=>{if(!started){started=true;load()}},ph=$('#ph');if(ph.complete&&ph.naturalWidth)go1();else{ph.addEventListener('load',go1);setTimeout(go1,4000)}
addEventListener('scroll',()=>{moved();kick()},{passive:true});addEventListener('resize',fit);fit();window.enter3D=()=>scrollTo({top:walk.offsetTop+(walk.offsetHeight-H)*AT,behavior:still?'auto':'smooth'});document.fonts.ready.then(()=>{tw=tag.offsetWidth;th=tag.offsetHeight;panel();kick()});
/* 喜歡用點的客人：點畫面（按鈕除外）自動慢慢帶到 5 樓；到了 5 樓再點一下，往下一段。
   自動前進時碰一下螢幕、滾輪或按鍵就停，交還控制 */
let auto=0,cut=-1e4;const halt=()=>{if(auto){cancelAnimationFrame(auto);auto=0;cut=performance.now()}};
for(const e of ['touchstart','wheel','keydown','mousedown'])addEventListener(e,halt,{passive:true});
live.addEventListener('click',e=>{if(e.target.closest('a,.btn,#toCard')||performance.now()-cut<500)return;
  if(cur>.79){if(touch)scrollTo({top:walk.offsetTop+walk.offsetHeight-50,behavior:still?'auto':'smooth'});return}
  const y0=scrollY,all=(walk.offsetHeight-H)*AT,y1=walk.offsetTop+all;if(still){scrollTo(0,y1);return}
  halt();let t0=0;const T=Math.max(1200,6500*(y1-y0)/all),go=n=>{t0=t0||n;const x=Math.min(1,(n-t0)/T),k=x<.5?2*x*x:1-2*(1-x)*(1-x);scrollTo({top:y0+(y1-y0)*k,behavior:'instant'});auto=x<1?requestAnimationFrame(go):0};auto=requestAnimationFrame(go)});
})();
