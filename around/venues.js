/* World Gym 林口長庚店、健身工廠 林口廠、林口國民運動中心：外觀依 2025-11 街景、空照圖與 2020–2022 年現場照片重畫（尺寸、高度為估計；廣告人像不重現） */
export function makeVenues({T,glow,M,mob,s}){
 const PX=mob?22:40,G={1:new T.Group(),2:new T.Group(),3:new T.Group()},FT='"Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif',SF='Georgia,"Times New Roman",serif';
 const mats={},mat=(c,o)=>mats[c+(o?JSON.stringify(o):'')]||=M(new T.Color(c),{roughness:.75,...o});
 /* 每棟用自己的座標：u 沿長邊、v 往內、z 高 */
 const site=(ring,ox,oy,ux,uy)=>{const g=new T.Group(),geo={};g.position.set(ox,0,-oy);g.rotation.y=Math.atan2(uy,ux);G[ring].add(g);
  const P=(u,v,z)=>new T.Vector3(u,z,-v),add=(c,a,n)=>{const b=geo[c]||={p:[],n:[]};for(const i of[0,1,2,0,2,3]){b.p.push(a[i].x,a[i].y,a[i].z);b.n.push(n.x,n.y,n.z)}};
  const q4=(c,a,b,d,e)=>{const n=b.clone().sub(a).cross(e.clone().sub(a)).normalize();add(c,[a,b,d,e],n)};
  const o={g,P,q4,
   box(c,u0,u1,v0,v1,z0,z1){const a=P(u0,v0,z0),b=P(u1,v0,z0),d=P(u1,v1,z0),e=P(u0,v1,z0),A=P(u0,v0,z1),B=P(u1,v0,z1),D=P(u1,v1,z1),E=P(u0,v1,z1);q4(c,a,b,B,A);q4(c,b,d,D,B);q4(c,d,e,E,D);q4(c,e,a,A,E);q4(c,A,B,D,E);if(z0>.2)q4(c,e,d,b,a)},
   /* 斜桿：兩點之間的方料 */
   bar(c,a,b,w,h=w){const A=P(...a),B=P(...b),m=new T.Mesh(new T.BoxGeometry(A.distanceTo(B),h,w),mat(c));m.position.copy(A).add(B).multiplyScalar(.5);m.quaternion.setFromUnitVectors(new T.Vector3(1,0,0),B.clone().sub(A).normalize());g.add(m)},
   poly(c,p,z){const sh=p.map(a=>new T.Vector2(a[0],a[1]));const b=geo[c]||={p:[],n:[]};for(const f of T.ShapeUtils.triangulateShape(sh,[])){const k=f.map(i=>p[i]),s2=(k[1][0]-k[0][0])*(k[2][1]-k[0][1])-(k[1][1]-k[0][1])*(k[2][0]-k[0][0]);for(const a of s2>0?k:[k[0],k[2],k[1]]){b.p.push(a[0],z,-a[1]);b.n.push(0,1,0)}}},
   /* 貼圖立面：從外面看，a 在左、b 在右；畫布單位是公尺，y 往上 */
   face(a,b,z0,z1,draw,{out=.04,k=PX,clip,lit=1}={}){const L=Math.hypot(b[0]-a[0],b[1]-a[1]),H=z1-z0,kk=Math.min(k,(mob?1536:3072)/L),t=[0,1].map(n=>{const c=document.createElement('canvas');c.width=Math.round(L*kk);c.height=Math.round(H*kk);const x=c.getContext('2d');x.setTransform(kk,0,0,-kk,0,c.height+z0*kk);const d={x,n,L,R:(x0,y0,w,h,col,night)=>{x.fillStyle=n?night||'#000':col;x.fillRect(x0,y0,w,h)},S:(pts,col,night)=>{x.fillStyle=n?night||'#000':col;x.beginPath();pts.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.closePath();x.fill()},X:(s,cx,cy,h,col,{f=FT,w=900,al='center',mw,night}={})=>{x.save();x.translate(cx,cy);x.scale(1/40,-1/40);x.fillStyle=n?night||col:col;x.font=`${w} ${h*40}px ${f}`;x.textAlign=al;x.textBaseline='middle';x.fillText(s,0,0,mw?mw*40:undefined);x.restore()},
     /* 玻璃窗帶：分割細條 */
     W:(x0,y0,w,h,m=1.2,fr='#b9bcbd',g0='#4d6470',g1='#1f2d35')=>{const q=x.createLinearGradient(0,y0+h,0,y0);q.addColorStop(0,n?'#e9c98a':g0);q.addColorStop(1,n?'#b98d4d':g1);x.fillStyle=q;x.fillRect(x0,y0,w,h);x.fillStyle=n?'#1a1208':fr;const N=Math.max(1,Math.round(w/m));for(let i=0;i<=N;i++)x.fillRect(x0+w*i/N-.045,y0,.09,h);x.fillRect(x0,y0,w,.08);x.fillRect(x0,y0+h-.08,w,.08)}};draw(d);const q=new T.CanvasTexture(c);q.colorSpace=T.SRGBColorSpace;q.anisotropy=mob?4:16;return q});
    const nx=(b[1]-a[1])/L,ny=-(b[0]-a[0])/L,o2=p=>[p[0]+nx*out,p[1]+ny*out],A=o2(a),B=o2(b),bg=new T.BufferGeometry(),pts=clip||[[0,z0],[L,z0],[L,z1],[0,z1]],tri=T.ShapeUtils.triangulateShape(pts.map(p=>new T.Vector2(...p)),[]),p=[],u=[],nn=[];
    for(const f of tri){const e=f.map(i=>pts[i]),s2=(e[1][0]-e[0][0])*(e[2][1]-e[0][1])-(e[1][1]-e[0][1])*(e[2][0]-e[0][0]);for(const[w,z]of s2>0?e:[e[0],e[2],e[1]]){const r=w/L;p.push(A[0]+(B[0]-A[0])*r,z,-(A[1]+(B[1]-A[1])*r));u.push(r,(z-z0)/H);nn.push(nx,0,-ny)}}
    bg.setAttribute('position',new T.Float32BufferAttribute(p,3));bg.setAttribute('uv',new T.Float32BufferAttribute(u,2));bg.setAttribute('normal',new T.Float32BufferAttribute(nn,3));g.add(new T.Mesh(bg,glow(M(0xffffff,{map:t[0],roughness:.7}),t[1],lit)))},
   end(){for(const c in geo){const b=new T.BufferGeometry();b.setAttribute('position',new T.Float32BufferAttribute(geo[c].p,3));b.setAttribute('normal',new T.Float32BufferAttribute(geo[c].n,3));g.add(new T.Mesh(b,mat(c,{side:T.DoubleSide})))}}};return o};
 const ribs=(d,x0,y0,w,h,c0,c1,c2,st=.36)=>{d.R(x0,y0,w,h,c0);if(d.n)return;for(let i=0;i*st<w;i++){d.R(x0+i*st,y0,.05,h,c1);d.R(x0+i*st+.08,y0,.07,h,c2)}};
 const tree=(o,u,v,r=3,h=8,c='#58753f')=>{const a=new T.Mesh(new T.CylinderGeometry(.16,.26,h*.6,6),mat('#6d5a47'));a.position.copy(o.P(u,v,h*.3));o.g.add(a);for(const[i,j,k,e]of[[0,0,0,1],[.5,.3,-.35,.72],[-.5,.25,-.2,.75],[.1,-.5,.35,.7]]){const m=new T.Mesh(new T.IcosahedronGeometry(r*e,1),mat(c,{flatShading:true}));m.position.copy(o.P(u+i*r,v+j*r,h*.72+k*r));m.scale.y=1.05;o.g.add(m)}};
 const car=(o,u,v,a,c)=>{const g=new T.Group(),b=new T.Mesh(new T.BoxGeometry(4.4,.75,1.8),mat(c)),t=new T.Mesh(new T.BoxGeometry(2.4,.6,1.6),mat('#27313a'));b.position.y=.7;t.position.set(-.2,1.3,0);g.add(b,t);g.position.copy(o.P(u,v,0));g.rotation.y=a;o.g.add(g)};

 /* ───── World Gym 林口長庚店：黑色浪板長形建築、圓弧屋頂、紅白招牌、黑框玻璃大廳，左邊是家樂福 ───── */
 {const o=site(1,149.5,-1012.5,59,-73.5),L=94.3,Wd=35.6,EA=9.6,CR=12.6,RED='#d5202b',arc=v=>EA+(CR-EA)*(1-((v-Wd/2)/(Wd/2))**2);
  /* 圓弧屋頂 */
  const N=14;for(let i=0;i<N;i++){const a=Wd*i/N,b=Wd*(i+1)/N,c=i%2?'#a7a49f':'#aeaba6';for(const[u0,u1,cc]of[[a<2.6?9.5:a<12.7?1.6:6.8,58,c],[58,L,'#938f8c']])o.q4(cc,o.P(u0,a,arc(a)),o.P(u1,a,arc(a)),o.P(u1,b,arc(b)),o.P(u0,b,arc(b)))}
  
  /* 山牆 */
  const gab=(u,v0,v1,fl,dr,z0=0)=>{const p=[];for(let i=0;i<=10;i++){const v=v0+(v1-v0)*i/10;p.push([Math.abs(v-(fl?v1:v0)),arc(v)])}const w=v1-v0;const c=[[0,z0],[w,z0],...p.sort((a,b)=>b[0]-a[0])];o.face(fl?[u,v1]:[u,v0],fl?[u,v0]:[u,v1],0,CR,dr,{clip:c})};
  gab(6.6,12.7,Wd,true,d=>{ribs(d,0,0,23,13,'#b9b7b1','#8f8d88','#cfcdc7',.45);for(const x of[7.5,10.5])d.W(x,8,1.5,1.1,.7);d.R(3,5.3,19.6,2.6,'#47602c','#1d2a12');d.X('更安心的食材',15.5,6.6,1.2,'#fff');d.R(3,3.1,19.6,2.2,'#ee7a22','#b3540f');d.X('Carrefour  家樂福',13,4.2,1.35,'#fff');d.R(3,0,19.6,3.1,'#d9d6cf','#b98d4d');d.W(4,0,6,2.8,1.5);d.R(11,0,4,2.9,'#1c2226','#ffe2a8');d.W(16,0,6,2.8,1.5)});
  gab(1.6,2.55,12.8,true,d=>{ribs(d,0,0,13,13,'#1d1f22','#0e0f10','#2f3236')},7.3);
  gab(L,0,Wd,false,d=>{ribs(d,0,0,36,13,'#8f8f8e','#747473','#a5a5a3',.45);for(let i=0;i<4;i++)d.W(4+i*8,6,3,1.6,1);for(let i=0;i<3;i++)d.R(5+i*10,0,4,3.6,'#6b6d6e')});
  o.face([L,Wd],[6.8,Wd],0,EA,d=>{ribs(d,0,0,88,10,'#b0aea8','#8e8c87','#c5c3bd',.45);for(let i=0;i<9;i++)d.W(4+i*9.4,6.2,3.4,1.5,1.1)});
  /* 正面＋轉角入口：招牌在上、玻璃往內縮 */
  const sg=(d,b)=>{d.R(0,0,30,20,RED,'#a3131c');const lw=Math.min(4.4,d.L*.42);d.R(.25,7.5,b?d.L*.5:lw,3.3,'#f3f1ec','#d9d6d0');const cx=b?d.L*.25+.25:lw/2+.25;d.X('WORLD',cx,9.75,b?1.35:1.05,RED,{f:SF,mw:b?d.L*.46:lw-.5});d.X('GYM',cx,8.35,b?1.35:1.05,RED,{f:SF,mw:lw-.8});const gl=(x,y,r)=>{const c=d.x;c.fillStyle=d.n?'#2b5b8c':'#2f6fb0';c.beginPath();c.arc(x,y,r,0,7);c.fill();c.fillStyle=d.n?'#2f6b3a':'#4c9a52';c.beginPath();c.arc(x-r*.25,y+r*.2,r*.42,0,7);c.arc(x+r*.4,y-r*.25,r*.3,0,7);c.fill()};if(b){d.X('LARGEST',d.L*.76,9.95,1.3,'#fff',{mw:d.L*.43});d.X('IN TAIWAN',d.L*.76,8.45,1.3,'#fff',{mw:d.L*.45})}else{d.X('WORLD GYM',lw+(d.L-lw)/2+.1,9.8,1.5,'#fff',{f:SF,mw:d.L-lw-.8});d.R(lw+(d.L-lw)*.5,7.75,(d.L-lw)*.46,1,'#15171a','#15171a');d.X('FITNESS',lw+(d.L-lw)*.73,8.25,.85,'#fff',{mw:(d.L-lw)*.4});d.X('www.worldgymtaiwan.com',lw+(d.L-lw)*.25,8.25,.42,'#fff',{w:600,mw:(d.L-lw)*.44})}};
  o.box('#b5161f',-1.4,9.4,.6,12.8,7.3,11);o.face([-1.4,12.8],[-1.4,.6],7.3,11,d=>sg(d,0),{out:.05});o.face([-1.4,.6],[9.4,.6],7.3,11,d=>sg(d,1),{out:.05});
  const lob=d=>{d.R(0,0,20,8,'#101214','#0d0a06');d.W(.2,2.7,d.L-.4,4.5,1.7,'#14171a','#55707c','#243640');d.R(.2,4.9,d.L-.4,.1,'#14171a');d.R(.2,0,d.L-.4,2.6,'#1a1d20','#3b2410');const c=['#d5202b','#e7a91c','#1d2126','#d5202b','#f0eee8','#d5202b'];for(let i=0;i*1.9<d.L-2;i++){d.R(.5+i*1.9,.25,1.6,2.1,c[i%6],c[i%6])}d.X('WORLD GYM',1.3+1.9*3,1.75,.42,'#fff',{mw:1.4});d.X('健身俱樂部',1.3+1.9*3,1.15,.34,'#fff',{mw:1.4})};
  o.box('#121416',2.2,9.6,3,12.4,0,7.3);o.face([2.2,12.4],[2.2,3],0,7.3,lob,{k:PX*1.2});o.face([2.2,3],[9.6,3],0,7.3,lob,{k:PX*1.2});
  for(const[u,v]of[[-.9,1.1],[-.9,12.2],[4,1.1]])o.box('#17191b',u,u+.45,v,v+.45,0,7.4);
  o.poly('#c9a227',[[-1.4,.6],[9.4,.6],[9.4,3],[2.2,3],[2.2,12.4],[-1.4,12.4]],.1);for(let i=0;i<6;i++)o.poly('#1b1d1f',[[.1+i*1.5,.7],[.8+i*1.5,.7],[1.8+i*1.5,2.9],[1.1+i*1.5,2.9]],.12);
  /* 文興路側：上半部黑色浪板、下面騎樓店面 */
  o.q4('#131517',o.P(9.6,3,4.1),o.P(9.6,0,4.1),o.P(9.6,0,EA),o.P(9.6,3,EA));
  o.face([9.6,0],[L,0],4.1,EA,d=>{ribs(d,0,4,85,6,'#25282c','#131517','#3a3f44');
   for(const[x,w]of[[10.5,3],[18,5.6],[31,6.2],[38.5,6.2],[52,6],[63,4.4]]){d.R(x-.15,5.6,w+.3,3.1,'#0f1113');d.W(x,5.75,w,2.8,1.3,'#1a1d20','#5d7480','#2a3a43')}for(const x of[75,77])d.W(x,6.1,1,1,.5);
   d.R(14.2,4.3,3.4,5.1,RED,'#8f1219');d.R(14.5,6.4,2.8,2.1,'#2a2d31','#2a2d31');d.X('WORLD GYM',15.9,8,.55,'#fff',{f:SF,mw:2.6});d.X('COME ON!',15.9,7.1,.55,'#ffd23c',{mw:2.5});
   for(const x of[5,28.5,48,60])d.R(x,8.1,1.1,.5,'#54595d')},{k:PX*.8});
  o.q4('#3b3e41',o.P(9.6,3.4,4.1),o.P(L,3.4,4.1),o.P(L,0,4.1),o.P(9.6,0,4.1));
  o.face([9.6,3.4],[L,3.4],0,4.1,d=>{d.R(0,0,85,4.1,'#3a3c3e','#1a120a');for(let i=0;i<13;i++){const x=.6+i*6.5;d.R(x,.1,5.3,3.1,['#5b2226','#2a3238','#4b4f52','#2c3437','#545a5d'][i%5],['#a2553a','#c69a58','#5a452b','#d6ac66','#5a452b'][i%5]);if(i%5==1||i%5==3)d.W(x+.3,.2,4.7,2.7,1.2,'#202528')}});
  /* 店招 */
  const sh=(u0,u1,z0,z1,bg,t,c='#fff',nb)=>{o.box(bg,u0,u1,-.5,0,z0,z1);o.face([u0,-.5],[u1,-.5],z0,z1,d=>{d.R(0,0,40,12,bg,nb||bg);d.X(t,d.L/2,(z0+z1)/2,(z1-z0)*.62,c,{mw:d.L-.5})})};
  sh(20,27,3.5,4.9,'#cf1f2a','鞋全家福');sh(40,47,3.3,4.4,'#1f5b60','足體養生館');sh(47.2,59,3.6,5.2,'#12536b','樂足軒','#f2f0e6');sh(59.2,64,3.3,4.3,'#1f5b60','養生會館');sh(81,85,4.3,5.7,'#1b1d20','WORLD GYM','#e6323c');
  for(let u=10;u<L;u+=6.5)o.box('#a8a59e',u,u+.7,-.05,.65,0,4.1);
  /* 前庭停車場、路口紅框招牌塔 */
  o.poly('#8b8d8e',[[-24,1],[-1.6,1],[-1.6,12.8],[6.4,12.8],[6.4,34],[-20,34]],.07);for(let i=0;i<8;i++)o.poly('#eceae4',[[-9,5+i*3.4],[-4.2,5+i*3.4],[-4.2,5.12+i*3.4],[-9,5.12+i*3.4]],.09);
  [['#e8e8e6',7],['#22262a',10.4],['#9aa0a4',17.2],['#f0efec',20.6],['#2b3a4a',27.4]].forEach(([c,v])=>car(o,-6.6,v-.3,0,c));[['#e8e8e6',9],['#8e2b2b',15.8],['#2a2e32',22.6]].forEach(([c,v])=>car(o,-15,v,0,c));
  {const u=-14,v=2.2;for(const a of[-1.1,1.1])for(const b of[-.5,.5])o.bar('#15181b',[u+a,v+b,0],[u+a,v+b,19.5],.22);for(let z=2;z<19;z+=2.2){o.bar('#15181b',[u-1.1,v-.5,z],[u+1.1,v-.5,z+2.2],.13);o.bar('#15181b',[u+1.1,v+.5,z],[u-1.1,v+.5,z+2.2],.13);o.bar('#15181b',[u-1.1,v,z],[u+1.1,v,z],.14)}
   o.box('#c81d28',u-2.3,u+2.3,v-1.1,v-.6,4.6,12.4);o.face([u-2.3,v-1.1],[u+2.3,v-1.1],4.6,12.4,d=>{d.R(0,0,9,14,'#c81d28','#9a141d');d.R(.4,5,3.8,7,'#f1efea','#cfcac2');d.X('WORLD',2.3,10.2,1.2,'#c81d28',{f:SF,mw:3.4});d.X('GYM',2.3,8.7,1.2,'#c81d28',{f:SF,mw:3});d.X('健身俱樂部',2.3,6.6,.75,'#1b1d20',{mw:3.4})});
   o.face([u+2.3,v-.6],[u-2.3,v-.6],4.6,12.4,d=>{d.R(0,0,9,14,'#c81d28','#9a141d');d.X('WORLD GYM',2.3,8.5,1,'#fff',{f:SF,mw:4})});o.box('#a8865c',u-1.5,u+1.5,v-.9,v+.9,0,2.2)}
  o.end()}

 /* ───── 健身工廠 林口廠：清水模三層樓，灰色斜帶從屋頂轉角往下延伸 ───── */
 {const S1=[1252.5,1386],S2=[1257.5,1386.5],E=[1270.5,1400],Nn=[1236,1422],W=[1222.5,1405],o=site(2,0,0,1,0),H=14,CC='#a5a39b',GR='#8a9097',GD='#e8a020';
  o.g.position.set(S1[0],0,-S1[1]);const l=p=>[p[0]-S1[0],p[1]-S1[1]],s1=l(S1),s2=l(S2),e=l(E),n=l(Nn),w=l(W),LD=Math.hypot(...w);
  const con=(d,a)=>{d.R(0,0,60,16,CC);if(d.n)return;for(let i=0;i<60;i++)d.R((i*7.13)%a,((i*3.7)%13),1.2+(i%4),.9+(i%3)*.5,i%2?'rgba(255,255,255,.07)':'rgba(40,40,40,.06)');for(const y of[4.6,8.9,12.2])d.R(0,y,60,.05,'#8b8982');for(let x=3;x<a;x+=3)d.R(x,0,.03,14,'#94928a')};
  const sign=(d,x,y,h)=>{const c=d.x;c.fillStyle=GD;for(const k of[0,1,2]){c.beginPath();c.moveTo(x+k*.12*h,y+h*.42-k*h*.3);c.lineTo(x+h*1.05,y+h*.42-k*h*.3);c.lineTo(x+h*.95,y+h*.24-k*h*.3);c.lineTo(x+k*.12*h-.05*h,y+h*.24-k*h*.3);c.closePath();c.fill()}d.X('健身工廠',x+h*1.25,y,h,'#f4f4f2',{al:'left',night:'#fff4dc'});};
  /* 四維路側 */
  o.face(w,s1,0,H,d=>{const a=LD;con(d,a);d.W(1.5,9.5,18,2.3,1.05);d.W(3,5.5,15.5,2.6,1.05);d.W(20,5.5,a-20.6,2.6,1.05);d.S([[22,9.3],[a-.5,9.3],[a-.5,11.9],[27.6,11.9]],'#33454f','#d9b372');if(!d.n)for(let x=23;x<a;x+=1.05)d.R(x,9.3,.09,Math.min(2.6,(x-22)/5.6*2.6+.1),'#b9bcbd');d.W(13,.15,a-13.2,3.5,1.05);d.R(13,3.65,a-13,1.5,'#7d7c77','#1d1a14');sign(d,a-13.5,4.45,1.15);d.X('林口廠',a-5.4,4.15,.5,'#f4f4f2',{al:'left',w:700});d.R(23,.1,3,3.3,'#15191c','#ffe0a0')});
  o.face(s1,s2,0,H,d=>{con(d,5);d.R(.15,4.7,4.75,7.5,'#2b2422','#3a2c22');if(!d.n)for(let y=0;y<18;y++)for(let x=0;x<6;x++)d.R(.2+x*.8+(y%2)*.3,4.75+y*.41,.72,.35,(x+y)%3?'#4a3a34':'#56443c');d.X('健身工廠',2.52,10.4,1.05,'#f6f4ee',{mw:4.3});d.X('FITNESS FACTORY',2.52,9.3,.5,GD,{mw:4.2});d.R(.6,8.7,3.9,.07,GD,GD);d.X('健不散',2.52,7.2,1.35,'#fff',{mw:4.2});d.X('林口廠',2.52,5.6,.7,GD);d.W(.1,.15,4.8,3.5,.95);d.R(0,3.65,5,1,'#7d7c77','#1d1a14')});
  /* 文化二路側 */
  o.face(s2,e,0,H,d=>{const a=d.L;con(d,a);d.W(.3,9.3,9,2.6,1);d.W(.3,5.5,a-.8,2.6,1);d.W(.2,.15,13,3.5,1);d.R(0,3.65,a,1.6,'#98968f','#1d1a14');sign(d,.6,4.4,1);d.R(13.6,0,4.3,3.6,'#83878a');if(!d.n)for(let y=.2;y<3.5;y+=.2)d.R(13.6,y,4.3,.03,'#6a6e71')});
  const LN=Math.hypot(n[0]-e[0],n[1]-e[1]);o.face(e,n,0,H,d=>{con(d,LN);for(const y of[5.5,9.5])for(let i=0;i<6;i++)d.W(3+i*6.3,y,3.4,1.6,1);d.R(4,0,4,3.4,'#6f7376')});o.face(n,w,0,H,d=>{con(d,22);for(const y of[5.5,9.5])for(let i=0;i<3;i++)d.W(2.5+i*6.5,y,3.6,1.6,1);d.R(8,0,6,3.6,'#3e4347','#6a5530')});
  /* 灰色斜帶：突出牆面 0.45 公尺 */
  const slab=(a,b,ps,t=.45)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),dx=(b[0]-a[0])/L,dy=(b[1]-a[1])/L,nx=dy,ny=-dx,p3=(p,k)=>o.P(a[0]+dx*p[0]+nx*k,a[1]+dy*p[0]+ny*k,p[1]),sh=ps.map(p=>new T.Vector2(...p));for(const f of T.ShapeUtils.triangulateShape(sh,[])){const q=f.map(i=>p3(ps[i],t));o.q4(GR,q[0],q[1],q[2],q[2])}ps.forEach((p,i)=>{const r=ps[(i+1)%ps.length];o.q4('#747a81',p3(p,0),p3(r,0),p3(r,t),p3(p,t))})};
  const A=LD;slab(w,s1,[[A+.3,14.5],[24.5,14.5],[12.2,5.3],[0,5.3],[0,3.4],[.8,3.4],[5.6,3.4],[6.6,2.9],[9.2,0],[13.6,0],[12.2,3.7],[17.6,3.7],[27.6,12.1],[A+.3,12.1]]);slab(s1,s2,[[-.3,12.3],[5.3,12.3],[5.3,14.5],[-.3,14.5]]);const B=Math.hypot(e[0]-s2[0],e[1]-s2[1]);slab(s2,e,[[-.3,14.5],[-.3,12.3],[10.2,12.3],[9.4,10],[2.2,0],[5.6,0],[12.4,8.6],[B,8.6],[B,14.5]]);
  o.box('#26292c',0,.01,0,.01,0,.01);o.poly('#b9b6ac',[s1,s2,e,n,w],13.6);
  const rim=[s1,s2,e,n,w];rim.forEach((a,i)=>{const b=rim[(i+1)%5];o.q4('#b3b1a9',o.P(...b,13.6),o.P(...a,13.6),o.P(...a,14.05),o.P(...b,14.05))});
  for(const[x,y]of[[-9,24],[-6.2,22],[-3.4,20.2]])o.box('#d3d4d2',x,x+2.1,y,y+1.3,13.6,15);o.box('#8f9291',-13,-9.8,25,27.5,13.6,16.2);
  /* 人行道、機車、行道樹 */
  const px=(a,b,u,k)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]);return[a[0]+(b[0]-a[0])*u/L+(b[1]-a[1])/L*k,a[1]+(b[1]-a[1])*u/L-(b[0]-a[0])/L*k]};
  o.poly('#c9c6bd',[px(w,s1,0,0),px(w,s1,0,7.5),px(w,s1,A+2,7.5),px(s2,e,-2,7),px(s2,e,B,7),e,s2,s1],.08);
  const mc=['#20262b','#d9dcde','#b0343a','#4e7f9a','#e3a7b5'];for(let i=0;i<17;i++){const q=px(w,s1,14+i*1.15,2.4),m=new T.Group(),b=new T.Mesh(new T.BoxGeometry(.5,.75,1.6),mat(mc[i%5])),h=new T.Mesh(new T.BoxGeometry(.6,.35,.2),mat('#15181a'));b.position.y=.6;h.position.set(0,1.1,-.6);m.add(b,h);m.position.copy(o.P(...q,0));m.rotation.y=-.56;o.g.add(m)}
  for(const u of[3,15,36])tree(o,...px(w,s1,u,6.3),2.5,7.5,'#56723f');for(const u of[8,16])tree(o,...px(s2,e,u,6),2.5,8,'#4f6b3a');
  o.end()}

 /* ───── 林口國民運動中心：灰白直條外牆、紅色大框、灰色高塔、屋頂綠色球場 ───── */
 {const o=site(3,1674,2162,29,48),R='#d8352a',R2='#b92a22',WT='#dfe1e2';
  const strip=(d,x0,y0,w,h,sd=3)=>{d.R(x0,y0,w,h,WT);if(d.n)return;const c=['#aab2b8','#c6cccf','#8f989f','#e9ebeb'];let x=x0,i=sd;while(x<x0+w){const q=Math.min([.7,1.1,.5,.9][i%4],x0+w-x);d.R(x,y0,q,h,c[(i*7)%4]);x+=q+[.9,.5,1.3,.7][(i*3)%4];i++}},sq=(d,a)=>a.forEach(([x,y])=>d.R(x,y,.95,.95,R,'#5c130f'));
  /* 主館 */
  o.box('#d5d7d8',12,50,8,36,0,13.5);o.box('#d5d7d8',12,50,8.02,36,13.5,16.4);
  /* 正面（文化二路側）：直條外牆 */
  o.box('#d5d7d8',20,47,.9,8,6.6,13.4);o.face([20,.9],[47,.9],6.6,13.4,d=>{strip(d,0,6.6,27,6.8,1);d.R(0,6.6,27,.35,'#f0f1f1');sq(d,[[2.8,9.6],[7,8.4],[10.3,7.4],[14.2,10.6],[17.2,9.4],[19.6,7.3],[23.8,10.3]])});
  o.face([12,2.4],[20,2.4],0,13.4,d=>{d.R(0,0,8,14,'#c8ccce');for(const y of[3.8,7.2,10.2])d.W(.3,y,7.4,1.9,1.5,'#3c4449');d.R(0,0,8,3,'#30363b','#5a452b');if(!d.n)for(let y=.2;y<3;y+=.35)d.R(0,y,8,.08,'#596067')});o.box('#c8ccce',12,20,2.44,8,0,13.4);
  o.face([20,6],[47,6],0,6.6,d=>{d.R(0,0,27,7,'#2b2f33','#3a2a14');d.W(.5,.1,26,3.3,1.8,'#555d63');d.W(.5,4,26,2.3,2.2,'#555d63')});o.poly('#3d4144',[[12,0],[47,0],[47,8],[12,8]],.12);
  /* 屋頂露台：後方牆、植栽 */
  o.face([12,8],[50,8],13.4,16.9,d=>{d.R(0,13,40,4,'#e3e4e4');for(let i=0;i<12;i++)d.R(1+i*3.1,13.6,1.3,2.5,'#9aa4ab',i%3?'#000':'#d9b372')});o.box('#9fae3c',21,33,1.3,2.3,13.4,14.1);
  /* 紅色大框＋格柵 */
  o.box(R,12,14,-.6,1.2,10.4,19.2);o.box(R,12,49,-.6,1.2,17.9,19.2);o.box(R,47,49,-.6,1.2,0,19.2);o.box(R,12,23.5,-.8,1,10.4,12.5);o.face([12,-.8],[23.5,-.8],10.4,12.5,d=>{d.R(0,10,12,3,R,'#7b1a15');d.X('林口國民運動中心',5.75,11.65,1.15,'#fff',{mw:10.8});d.X('Linkou Civil Sports Center',7.6,10.8,.42,'#fff',{w:600,mw:6.4})});
  for(let i=0;i<24;i++){const u=14.3+i*1.4,dr=i>8&&i<20?Math.sin((i-8)/12*Math.PI)*1.9:0;o.bar(R,[u,.6,18.6-dr],[u,8,18.2],.28,.4)}o.bar(R,[12,8,18.2],[49,8,18.2],.4);
  /* 紅色雨遮入口 */
  o.box(R,18.5,23,-2.6,3,3.5,6.8);for(const[a,b]of[[0,3.5],[1,4.5]])0;o.q4(R,o.P(23,-4.6,3.5),o.P(47,-3,3.5),o.P(47,-3,4.5),o.P(23,-4.6,4.8));o.q4(R2,o.P(23,3,3.5),o.P(47,3,3.5),o.P(47,-3,3.5),o.P(23,-4.6,3.5));o.q4(R,o.P(23,-4.6,4.8),o.P(47,-3,4.5),o.P(47,2,4.5),o.P(23,2,4.8));o.q4(R,o.P(18.5,-2.6,3.5),o.P(23,-4.6,3.5),o.P(23,-4.6,4.8),o.P(18.5,-2.6,6.8));
  for(let i=0;i<7;i++)o.bar(R,[25+i*3.4,-3.6,4.6],[25.8+i*3.4,.8,7.4],.14);['#3f9d6a','#e9e6dc','#3b6fb5','#e8b52c','#e9e6dc'].forEach((c,i)=>{const m=new T.Mesh(new T.CylinderGeometry(.75,.75,.1,20),mat(c));m.position.copy(o.P(27+i*4,-2.6,4.85));o.g.add(m)});
  /* 南側服務棟與灰色高塔 */
  o.box('#b4bac0',.5,12,0,14,0,24);o.face([.5,0],[12,0],0,24,d=>{d.R(0,0,12,24,'#aab1b8');if(!d.n){for(let y=0;y<24;y+=.8)d.R(0,y,12,.03,'#9aa2a9');for(let x=0;x<12;x+=1.9)d.R(x,0,.03,24,'#9aa2a9')}d.R(0,16,12,.5,'#d6dadd');d.W(1,11.4,5.6,4,1.4,'#15191c','#2f3e47','#151d22');d.R(3.5,10.2,4,1.6,'#8ba3b5');d.W(6,7,5.6,2.6,1.4,'#15191c','#2f3e47','#151d22')});
  o.face([.5,14],[.5,0],0,24,d=>{d.R(0,0,14,24,'#9ba3ab');for(const x of[1.5,10.5])d.R(x,0,1.1,15.5,R,'#4d110d');for(const y of[3.4,7.3,11.2])d.W(2.8,y,7.4,2.8,1.6,'#22282c','#33434c','#161f24')});
  o.box('#cfd2d3',0,12,14,40.8,0,16.6);o.face([0,40.8],[0,14],0,16.6,d=>{d.R(0,0,27,17,'#c4c8ca');d.R(0,11.6,27,5,'#d4d7d8');d.R(0,11.4,27,.3,'#eceded');for(const x of[9,14.5,20,25.6])d.R(x,0,1.1,11.2,R,'#4d110d');for(const y of[3.6,7.5])d.W(10.3,y,16,3,1.7,'#22282c','#33434c','#161f24');for(const y of[2.5,6])d.W(2,y,3.4,1.5,1.1,'#333a3f');d.W(3,13.3,1,1,.5)});
  o.face([12,40.8],[0,40.8],0,16.6,d=>{d.R(0,0,12,17,'#d4d7d8');d.R(0,11.4,12,.3,'#eceded');d.W(1,8,3,2.4,1.2);d.W(7,3,3.5,2.4,1.2);d.R(0,0,12,2.4,'#7b8186')});
  o.box('#d9dbdc',1.5,10.5,26,38,16.6,18.8);o.box('#4a5257',2,10,15,24,16.6,19.3);o.box('#c3c8cb',3,9,3,10,24,25.2);
  /* 北側溫水游泳池棟：深色屋頂格柵 */
  o.box('#a4abb0',50,63,5,36,0,12.6);for(let i=0;i<9;i++)o.box(i%2?'#3a4247':'#59636a',50.4+i*1.38,51.3+i*1.38,5.6,35.4,12.6,13.3);
  o.face([49,1],[49.9,5],0,13,d=>{d.R(0,0,9,13,'#8d959b')});o.face([50,5],[63,5],0,12.6,d=>{d.R(0,0,14,13,'#8f989f');d.W(1,1,11,4,1.6,'#3c4449');d.W(1,7,11,3.6,1.6,'#3c4449')});o.face([63,5],[63,36],0,12.6,d=>{strip(d,0,0,31,12.6,2);d.R(0,0,31,3,'#7b8186');for(let i=0;i<7;i++)d.W(1.5+i*4.2,8.6,2.6,2.2,1.3);sq(d,[[4,5],[12,6.4],[20,4.6],[26,6.6]])});
  /* 背面（公園側）：直條外牆、方窗、紅框大門、大階梯 */
  o.face([63,36],[12,36],0,16.4,d=>{d.R(0,12.6,13,4,'#000');strip(d,0,0,51,16.4,4);for(const y of[12.3,7])d.R(0,y,51,.3,'#f3f4f4');d.R(0,0,51,2.6,'#7b8186');for(let i=0;i<17;i++)if(i%4!=3)d.W(3.5+i*2.75,13.1,i%3?1.05:1.8,1.9,.9,'#3b4248','#475862','#232f36');sq(d,[[3,9.8],[6,7.6],[8.6,10.6],[11,8.6],[13.5,5.6],[15.5,9],[18,10.7],[21,8.2],[35,10.4],[9.5,3.6]]);d.W(5,.2,8,2.1,1.3,'#30363a');d.R(25,2.6,16,5.8,'#4b5358','#c79a55');d.W(27,2.8,12,4.6,2,'#22282c')},{clip:[[0,0],[51,0],[51,16.4],[13,16.4],[13,12.6],[0,12.6]]});
  o.box(R,22.5,24.3,36,40.5,2.2,9.3);o.box(R,37,39.4,36,41.5,1.6,10.2);o.box(R,22.5,39.4,36,40.8,8.6,10.2);
  for(let i=0;i<12;i++)o.box(i%2?'#b9b8b2':'#c6c5bf',21,36.6,40.5+i*.8,41.3+i*.8,0,2.9-i*.24);o.box('#a9a8a2',20.3,21,36,50,0,1.8);o.box('#c6c5bf',21,37,36,40.5,0,2.9);
  o.bar(R,[37.8,41,4.4],[41.5,50,1.1],.5,.7);o.bar('#e4e5e5',[37.8,41,3.2],[41.5,50,0],.4,1.6);
  /* 公園裡的紅色斜板涼亭 */
  {const a=[41,49.5,.1],b=[49,51,.1],c=[46.4,54.5,6.4],d=[40.6,53,6.8],e=[44.6,62,3.2],f=[39.2,60.4,3.4],t=(p,q)=>o.P(p[0],p[1],p[2]+q);for(const q of[0,.7]){o.q4(q?R:R2,t(a,q),t(b,q),t(c,q),t(d,q));o.q4(q?R:R2,t(d,q),t(c,q),t(e,q),t(f,q))}for(const[p,q]of[[a,b],[b,c],[c,e],[e,f],[f,d],[d,a]])o.q4(R,t(p,0),t(q,0),t(q,.7),t(p,.7));for(const k of[c,d,e,f])o.bar('#3a4046',[43.2,56.5,0],[k[0]*.85+43.2*.15,k[1]*.85+56.5*.15,k[2]*.97],.22)}
  /* 屋頂球場 */
  o.poly('#c9bd97',[[12.3,8.3],[49.8,8.3],[49.8,35.7],[12.3,35.7]],16.45);o.poly('#4f8a45',[[14.6,10],[48,10],[48,34.4],[14.6,34.4]],16.5);for(let i=0;i<4;i++)o.poly('#5a964f',[[18.8+i*8.3,10],[22.9+i*8.3,10],[22.9+i*8.3,34.4],[18.8+i*8.3,34.4]],16.52);
  const ln=(p,w=.14)=>p.forEach((a,i)=>{if(!i)return;const b=p[i-1],l=Math.hypot(a[0]-b[0],a[1]-b[1]),x=(a[1]-b[1])/l*w/2,y=-(a[0]-b[0])/l*w/2;o.poly('#eef0ea',[[b[0]-x,b[1]-y],[a[0]-x,a[1]-y],[a[0]+x,a[1]+y],[b[0]+x,b[1]+y]],16.56)});ln([[15.6,11],[47,11],[47,33.4],[15.6,33.4],[15.6,11]]);ln([[31.3,11],[31.3,33.4]]);ln(Array.from({length:25},(_,i)=>[31.3+3*Math.cos(i*Math.PI/12),22.2+3*Math.sin(i*Math.PI/12)]));ln([[15.6,17],[20,17],[20,27.4],[15.6,27.4]]);ln([[47,17],[42.6,17],[42.6,27.4],[47,27.4]]);
  for(const[a,b]of[[[12,8],[50,8]],[[50,8],[50,36]],[[50,36],[12,36]],[[12,36],[12,8]]]){o.bar('#eceded',[...a,16.9],[...b,16.9],.5,1);o.bar('#7c868c',[...a,18.9],[...b,18.9],.08);const L=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let i=0;i<L;i+=4)o.bar('#7c868c',[a[0]+(b[0]-a[0])*i/L,a[1]+(b[1]-a[1])*i/L,17],[a[0]+(b[0]-a[0])*i/L,a[1]+(b[1]-a[1])*i/L,18.9],.08)}
  /* 入口廣場、樹 */
  o.poly('#cfc4b4',[[17,0],[49,0],[50,-10],[44,-30],[34,-30],[24,-14],[16,-9]],.4);o.poly('#a9543f',[[30,-3],[42,-3],[42,-30],[36,-30]],.43);
  for(const[u,v,r,h]of[[2,-7,3.4,13],[-3,-3,3.2,12],[7,-11,3.6,14],[12,-9,3,11],[-7,4,3.4,11],[16,-17,3.3,11],[23,-22,3,9],[53,-6,3.6,12],[58,-2,3.5,12],[62,-9,3.6,11],[50,-20,3.2,9],[57,-18,3.4,10],[8,-20,3.4,10],[-3,-15,3.6,12],[67,2,3.3,10],[70,14,3.4,10],[30,-34,2.4,7],[18,-30,2.5,7],[52,-31,2.5,7],[-9,20,3,9],[-9,32,3,9],[68,28,3,9],[-4,46,2.6,7]])tree(o,u,v,r,h,h>10?'#456238':'#5f7d45');
  o.end()}
 for(const k in G){G[k].visible=k==1;s.add(G[k])}
 return{G,C:{'World Gym 林口長庚店':[170,-1014,48],'健身工廠 林口廠':[1246,1402,22],'林口國民運動中心':[1671,2190,36]},H:{'World Gym 林口長庚店':13,'健身工廠 林口廠':15,'林口國民運動中心':25},
  /* 近看鏡頭：[看的點, 鏡頭位置]（電腦）、手機另外退遠 */
  V:{'World Gym 林口長庚店':[[160,-1018,5.6],[121,-995.5,11]],'健身工廠 林口廠':[[1249,1396,6.5],[1243,1345,17]],'林口國民運動中心':[[1676,2189,8],[1735,2150,31]]},P:{'World Gym 林口長庚店':1.25,'健身工廠 林口廠':1.3,'林口國民運動中心':1.3}}}
