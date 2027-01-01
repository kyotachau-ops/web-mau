// Cảnh thành phố sau lưng nhóm bạn ở trang đầu: tranh tĩnh thật nét vẽ từ bản đồ 3D của app; xe, thuyền, sóng nước, mây và bảng giá chạy sống bên trên.
// Xe và thuyền là tranh minh họa, không phải tình trạng giao thông thật.
import {tem} from "./tem.js";
// đường chạy và vùng nước, vạch theo khung tranh 1600 x 800
const SONG=[[400,870],[520,705],[640,572],[750,503],[860,466],[1000,428],[1150,398],[1290,366],[1420,360],[1660,366]];
const NUOC=[[[600,452],[862,530],[862,900],[-100,900],[-100,452]],[[700,455],[900,515],[1380,395],[1270,352],[1270,200],[700,200]],[[1300,350],[1420,392],[1700,392],[1700,200],[1300,200]]];
const DUONG=[{d:[[505,418],[565,431],[640,449],[895,525],[915,538],[902,560],[882,588],[848,650],[820,720],[808,800],[806,860]],lan:[[1,-9],[1,-20],[-1,9],[-1,20]],n:5},
  {d:[[1232,606],[1300,629],[1450,667],[1640,716]],lan:[[1,-8],[-1,8]],n:3},{d:[[1240,860],[1243,790],[1252,690],[1264,630],[1312,574],[1372,534]],lan:[[1,-9],[-1,9]],n:3}];
const MAU=["#ee3a2c","#fbfbf7","#2b79dd","#ffcc1f","#21ae8c","#f88029","#c9d0dc"],MUC="#1a1526";
// từng khối hộp: đầu, đuôi, nửa rộng, đáy, đỉnh, màu (0 là màu xe)
const XE=[[[-2.2,2.2,.95,.2,1.05,0],[-1.5,1,.8,1.05,1.7,"#5b85a8"],[-1.3,.8,.74,1.7,1.85,0]],[[-5,5,1.3,.3,1.5,0],[-4.9,4.9,1.25,1.5,2.5,"#5b85a8"],[-5,5,1.3,2.5,3,"#fcfcf8"]],[[1.3,2.9,1.05,.3,2.2,0],[-2.9,1,1.15,.4,2.7,"#fcfcf8"]]];
const TAU=[[-13,9,3.6,.2,2.6,"#fcfcf8",15],[-10,5,2.9,2.6,5,"#5b85a8"],[-10.6,5.6,3.1,5,5.7,0],[-7,0,1.9,5.7,7.4,"#fcfcf8"]];
const toi=(m,k)=>{const v=parseInt(m.slice(1),16);return`rgb(${[16,8,0].map(b=>Math.round((v>>b&255)*k)).join()})`};
const bam=a=>{const v=Math.sin(a*127.1)*43758.5453;return v-Math.floor(v)};
const cum=(x,y,k)=>{const c=[[0,0,34],[38,-20,42],[84,-30,50],[132,-16,40],[168,2,30]],ve=(dx,dy,g,m)=>c.map(([a,b,r])=>`<circle cx="${x+(a+dx)*k}" cy="${y+(b+dy)*k}" r="${(r+g)*k}" fill="${m}"/>`).join("");return ve(0,0,0,"#b7dcfb")+ve(-3,-7,-4,"#fff")};
const mayTroi=(ds)=>{const g=ds.map(q=>cum(...q)).join("");return`<svg viewBox="0 0 3200 126" preserveAspectRatio="none">${g}<g transform="translate(1600)">${g}</g></svg>`};
function song(o,cv,B,tinh){ // vẽ xe, thuyền, sóng nước
  const g=cv.getContext("2d"),H=B.chieu,[a,b,c,d,e,f,h,i]=H,D=a*(e-f*i)-b*(d-f*h)+c*(d*i-e*h),N=[e-f*i,c*i-b,b*f-c*e,f*h-d,a-c*h,c*d-a*f,d*i-e*h,b*h-a*i,a*e-b*d].map(v=>v/D);
  const dat=([u,v])=>{const w=N[6]*u+N[7]*v+N[8];return[(N[0]*u+N[1]*v+N[2])/w,(N[3]*u+N[4]*v+N[5])/w]},DUNG=Math.hypot(a-h*B.w/2,b-i*B.w/2)*.966;
  const ra=(x,y,z=0)=>{const w=h*x+i*y+1;return[(a*x+b*y+c)/w,(d*x+e*y+f)/w-z*DUNG/w]};
  const tuyen=P=>{const Q=P.map(dat);let t=0;return Q.map((q,j)=>{if(j)t+=Math.hypot(q[0]-Q[j-1][0],q[1]-Q[j-1][1]);return[...q,t]})};
  const cho=(Q,t,ch,le)=>{const dai=Q.at(-1)[2];t=((t%dai)+dai)%dai;const mo=Math.min(1,Math.min(t,dai-t)/40);if(ch<0)t=dai-t;let j=1;while(j<Q.length-1&&Q[j][2]<t)j++;const p=Q[j-1],q=Q[j],l=q[2]-p[2],u=(t-p[2])/l,hg=k=>{const m=Q[Math.max(0,Math.min(Q.length-2,k))],n=Q[Math.max(1,Math.min(Q.length-1,k+1))],s=Math.hypot(n[0]-m[0],n[1]-m[1]);return[(n[0]-m[0])/s,(n[1]-m[1])/s]};
    const h0=hg(j-1),hk=u<.5?hg(j-2):hg(j),v=Math.abs(u-.5),x=h0[0]*(1-v)+hk[0]*v,y=h0[1]*(1-v)+hk[1]*v,s=Math.hypot(x,y),X=x/s,Y=y/s;return{x:p[0]+(q[0]-p[0])*u-Y*le,y:p[1]+(q[1]-p[1])*u+X*le,cx:X*ch,cy:Y*ch,mo}};
  const R=tuyen(SONG),L=DUONG.map(r=>({...r,Q:tuyen(r.d)})),xe=[],tau=[0,1,2,3].map(k=>({t:k*.25+.07,ch:k%2?-1:1,le:k%2?26:-26,mau:MAU[[0,3,5,2][k]]}));
  L.forEach((r,j)=>r.lan.forEach(([ch,le],l)=>{for(let k=0;k<r.n;k++){const s=bam(j*31+l*7+k*3.3+1);xe.push({r,ch,le,v:15+l*2.5,t:(k+s*.6)/r.n,kieu:s<.14?1:s<.26?2:0,mau:MAU[Math.floor(bam(s*91)*7)]})}}));
  const gon=Array.from({length:54},(_,k)=>{const q=cho(R,bam(k+2)*R.at(-1)[2],1,(bam(k*3+5)-.5)*120);return{p:ra(q.x,q.y),w:1/(h*q.x+i*q.y+1),pha:bam(k*7)*9,nh:.5+bam(k*5)*.6}});
  const net=(P,m)=>{g.beginPath();P.forEach(([x,y],j)=>j?g.lineTo(x,y):g.moveTo(x,y));g.closePath();m?(g.fillStyle=m,g.fill()):g.stroke()};
  const khoi=(q,ds,k,mau)=>{const pt=(l,w,z)=>ra(q.x+(q.cx*l-q.cy*w)*k,q.y+(q.cy*l+q.cx*w)*k,z*k),F=[];
    for(const[x0,x1,w,z0,z1,m0,mui]of ds){const m=m0||mau,G=mui?[[x0,-w],[x1,-w],[mui,0],[x1,w],[x0,w]]:[[x0,-w],[x1,-w],[x1,w],[x0,w]],A=G.map(([l,v])=>pt(l,v,z0)),T=G.map(([l,v])=>pt(l,v,z1)),dt=P=>P.reduce((s,p,j)=>{const n=P[(j+1)%P.length];return s+p[0]*n[1]-n[0]*p[1]},0),dau=Math.sign(dt(T));
      G.forEach((_,j)=>{const n=(j+1)%G.length,P=[A[j],A[n],T[n],T[j]];if(dt(P)*dau>0)F.push([P,toi(m,Math.abs(P[0][0]-P[1][0])>Math.abs(P[0][1]-P[1][1])*2?.86:.72)])});F.push([T,m])}
    g.strokeStyle=MUC;for(const[P]of F)net(P);for(const[P,m]of F)net(P,m);return pt};
  const ve=t=>{g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);const s=cv.width/B.w;g.setTransform(s,0,0,s,0,0);g.lineJoin=g.lineCap="round";
    g.save();g.beginPath();for(const P of NUOC)P.forEach(([x,y],j)=>j?g.lineTo(x,y):g.moveTo(x,y));g.clip();g.strokeStyle="#fff";
    for(const n of gon){const o=Math.sin(t*n.nh+n.pha);if(o<=0)continue;g.globalAlpha=o*.85;g.lineWidth=1.1*n.w;const l=7*n.w*(.5+o*.5);g.beginPath();g.moveTo(n.p[0]-l,n.p[1]-l*.22);g.lineTo(n.p[0]+l,n.p[1]+l*.22);g.stroke()}
    g.globalAlpha=1;for(const u of tau){const q=cho(R,u.t*R.at(-1)[2]+t*11,u.ch,u.le);g.globalAlpha=q.mo;const pt=(l,w)=>ra(q.x+(q.cx*l-q.cy*w)*1.7,q.y+(q.cy*l+q.cx*w)*1.7),r=10+Math.sin(t*3+u.t*9);net([pt(-11,-3),pt(-11,3),pt(-44,r),pt(-44,-r)],"#e9f8ffb0");g.lineWidth=1.6;khoi(q,TAU,1.7,u.mau)}g.restore();
    g.lineWidth=1.3;const V=xe.map(u=>{const q=cho(u.r.Q,u.t*u.r.Q.at(-1)[2]+t*u.v,u.ch,u.le);return{u,q,y:ra(q.x,q.y)[1]}}).sort((m,n)=>m.y-n.y);for(const{u,q}of V){g.globalAlpha=q.mo;khoi(q,XE[u.kieu],2.6,u.mau)}g.globalAlpha=1};
  return ve}
export async function canh(kdau,{nhan,giam}){
  const B=await(await fetch("anh/canh.json")).json(),o=document.createElement("div");o.className="canh3d";
  o.innerHTML=`<div class="tranh"><div class="troi" aria-hidden="true"><div>${mayTroi([[60,96,.62],[520,104,.5],[980,92,.66],[1400,102,.52]])}</div><div>${mayTroi([[250,110,1.05],[800,118,.9],[1210,112,1.1]])}</div></div><img alt="" decoding="async" src="anh/canh-1920.webp" srcset="anh/canh-1920.webp 1920w,anh/canh-3200.webp 3200w"><canvas aria-hidden="true"></canvas><i class="bongmay"></i><i class="bongmay"></i></div><div class="bien"></div><small>© OpenStreetMap, Overture, Google</small>`;
  if(!kdau.isConnected)return;kdau.prepend(o);kdau.classList.add("cocanh");
  const tr=o.firstChild,im=tr.querySelector("img"),cv=tr.querySelector("canvas"),b=o.children[1],ve=song(o,cv,B);let gio=20,cu=0;
  const C=(await Promise.all(B.cho.map(async q=>({...q,n:await nhan(q).catch(()=>null)})))).filter(q=>q.n);if(!o.isConnected)return;
  b.innerHTML=C.map((q,i)=>`<a href="#/cho/${q.id}" style="--m:${q.n.mau};--i:${i}" class="${q.n.gia==="0đ"?"free":""}"><span>${tem(q.l)}<em>${q.n.gia}</em></span><b>${q.n.ten}</b></a>`).join("");
  const xep=()=>{const W=o.clientWidth,H=o.clientHeight;if(!W)return;const s=Math.max(W/B.w,H/B.h),x0=Math.round((W-B.w*s)/2),y0=Math.round((H-B.h*s)*.3),w=Math.ceil(B.w*s),r=Math.min(devicePixelRatio||1,2);tr.style.cssText=`left:${x0}px;top:${y0}px;width:${w}px;height:${Math.ceil(B.h*s)}px`;im.sizes=Math.round(w*1.15)+"px";cv.width=Math.round(w*r);cv.height=Math.round(B.h*s*r);ve(gio);
    C.forEach((q,j)=>{const x=x0+q.p[0]*s,y=y0+q.p[1]*s,n=b.children[j].style;n.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;n.visibility=x<64||x>W-64?"hidden":""})};
  new ResizeObserver(xep).observe(o);xep();if(giam)return;
  let thay=true,chay=false;const nhip=t=>{if(!o.isConnected||!thay||document.hidden){chay=false;return}if(t-cu>=15){gio+=Math.min(.05,(t-cu)/1000);cu=t;ve(gio)}requestAnimationFrame(nhip)},di=()=>{if(!chay&&thay&&o.isConnected&&!document.hidden){chay=true;cu=performance.now();requestAnimationFrame(nhip)}};
  new IntersectionObserver(([e])=>{thay=e.isIntersecting;o.classList.toggle("nghi",!thay);di()}).observe(o);document.addEventListener("visibilitychange",di);di()}
