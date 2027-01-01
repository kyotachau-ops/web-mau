// Cảnh thành phố sau lưng nhóm bạn ở trang đầu: phim quay từ bản đồ 3D của app, bảng giá là dữ liệu sống gắn theo từng khung.
import {tem} from "./tem.js";
export async function canh(kdau,{nhan,giam}){
  const B=await(await fetch("anh/canh.json")).json(),o=document.createElement("div");o.className="canh3d";
  o.innerHTML=`<video muted loop playsinline preload="auto" poster="anh/canh.webp" aria-hidden="true" tabindex="-1"><source src="anh/canh-av1.mp4" type='video/mp4; codecs="av01.0.08M.08"'><source src="anh/canh.mp4" type="video/mp4"></video><div class="bien"></div><small>© OpenStreetMap, Overture, Google</small>`;
  if(!kdau.isConnected)return;kdau.prepend(o);kdau.classList.add("cocanh");
  const v=o.firstChild,b=o.children[1];v.muted=true;
  const C=(await Promise.all(B.cho.map(async q=>({...q,n:await nhan(q).catch(()=>null)})))).filter(q=>q.n);if(!o.isConnected)return;
  b.innerHTML=C.map((q,i)=>`<a href="#/cho/${q.id}" style="--m:${q.n.mau};--i:${i}" class="${q.n.gia==="0đ"?"free":""}"><span>${tem(q.l)}<em>${q.n.gia}</em></span><b>${q.n.ten}</b></a>`).join("");
  const dat=t=>{const W=o.clientWidth,H=o.clientHeight,s=Math.max(W/B.w,H/B.h),x0=(W-B.w*s)/2,y0=(H-B.h*s)*.3,n=C[0].p.length/2-1,f=(t/B.giay%1)*n,i=Math.floor(f),k=f-i;
    C.forEach((q,j)=>{const g=a=>q.p[i*2+a]*(1-k)+q.p[i*2+2+a]*k,x=x0+g(0)*s,y=y0+g(1)*s;b.children[j].style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;b.children[j].style.visibility=x<64||x>W-64?"hidden":""})};
  dat(0);if(giam)return;
  let thay=true,chay=false;const nhip=()=>{if(!o.isConnected)return;if(!thay||document.hidden||v.paused){chay=false;return}dat(v.currentTime);requestAnimationFrame(nhip)},di=()=>{if(!chay){chay=true;requestAnimationFrame(nhip)}};
  v.addEventListener("playing",di);addEventListener("resize",()=>o.isConnected&&dat(v.currentTime));
  new IntersectionObserver(([e])=>{thay=e.isIntersecting;if(thay)v.play().catch(()=>{});else v.pause()}).observe(o);
  document.addEventListener("visibilitychange",()=>{if(!document.hidden&&thay&&o.isConnected)v.play().catch(()=>{})})}
