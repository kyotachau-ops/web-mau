// Xưởng nhân vật: chọn từng món, thấy ngay trên người.
import * as N from "./nhanvat.js";
const MON=[["Tóc",["kieu"],"toc",N.TOCMAU],["Mặt",["mat","mieng"],"da",N.DA],["Áo",["ao"],"mauao",N.AOMAU],["Mũ",["mu"],"mauao",N.AOMAU],["Đeo thêm",["phu","cam","ban"],null],["Xe, nền",["loxe","xe"],"nen",N.NEN]];
const TEN={kieu:N.TOC.map(x=>x[0]),mat:N.MAT_,mieng:N.MIENG,ao:N.AO,mu:N.MU,phu:N.PHU,cam:N.CAM,loxe:N.LOXE,ban:["Đi một mình","Có tắc kè"],xe:["Đỏ","Vàng","Xanh dương","Xanh lá","Cam","Tím","Trắng","Đen"]};
const MAU={toc:"Màu tóc",da:"Màu da",mauao:"Màu áo và mũ",nen:"Màu nền"};
export const html=()=>`<div class="san"></div><div class="do"><div class="mons" role="group" aria-label="Chọn món">${MON.map((m,i)=>`<button class="chip" data-mon="${i}" aria-pressed="${!i}">${m[0]}</button>`).join("")}</div><div class="cuon"></div><div class="xong"><button class="nut" data-the>Tải ảnh</button><button class="nut chinh" data-xongnv>Xong, đi thôi!</button></div></div>`;
export function song(tam,dau,{xong,the,dem={},bao}){let o=N.sach(dau),mon=0;const $=s=>tam.querySelector(s);
  const san=()=>{const s=$(".san"),x=mon===5;s.style.setProperty("--b",N.NEN[o.nen]);s.innerHTML=(x?N.nguoiXe(o):N.banThan(o))+`<button class="nut vang" data-ngau>Đổi hết</button>`;s.classList.remove("nay");void s.offsetWidth;s.classList.add("nay")};
  const do1=()=>{const[,ks,mk,ms]=MON[mon];$(".cuon").innerHTML=(mk?`<div class="sac" role="group" aria-label="${MAU[mk]}">${ms.map((c,i)=>`<button style="--s:${c}" data-k="${mk}" data-i="${i}" aria-pressed="${o[mk]===i}" aria-label="${MAU[mk]} ${i+1}"></button>`).join("")}</div>`:"")+ks.map((k,j)=>`<div class="kieus" ${j?'style="margin-top:9px"':""}>${TEN[k].map((t,i)=>{const q=!N.daMo(k,i,dem)&&N.quaCua(k,i);return`<button data-k="${k}" data-i="${i}" aria-pressed="${o[k]===i}"${q?` class="khoa" aria-label="${t}, chưa mở: ${dem[q[2]]||0} trên ${q[3]} ${q[4]}"`:""}>${(k==="xe"||k==="loxe"?N.nguoiXe:N.banThan)({...o,...(k==="kieu"&&{mu:0}),...(k==="mat"&&o.phu===2&&{phu:0}),...(k==="mieng"&&o.phu===3&&{phu:0}),...(k!=="ban"&&{ban:0}),[k]:i}).replace("0 -14 400 640","20 232 360 394")}<span>${q?`${dem[q[2]]||0}/${q[3]} ${q[4]}`:t}</span></button>`}).join("")}</div>`).join("")};
  san();do1();
  tam.onclick=e=>{const n=e.target.closest("button");if(!n)return;const d=n.dataset;
    if(d.mon){mon=+d.mon;tam.querySelectorAll("[data-mon]").forEach(b=>b.setAttribute("aria-pressed",b===n));n.scrollIntoView({block:"nearest",inline:"center",behavior:"smooth"});$(".cuon").scrollTop=0;san();do1()}
    else if(d.k&&!N.daMo(d.k,+d.i,dem)){const q=N.quaCua(d.k,+d.i);bao(`Đi thêm ${q[3]-(dem[q[2]]||0)} ${q[4]} rồi bấm Đã đi là mở`)}
    else if(d.k){o={...o,[d.k]:+d.i,...(d.k==="kieu"&&o.mu&&o.mu!==4&&{mu:0})};const y=$(".cuon").scrollTop;san();do1();$(".cuon").scrollTop=y;$(`[data-k="${d.k}"][data-i="${d.i}"]`)?.focus({preventScroll:true})}
    else if("ngau" in d){o=N.ngau(dem);san();do1();$("[data-ngau]").focus({preventScroll:true})}
    else if("the" in d)the(o);
    else if("xongnv" in d)xong(o)}}
const hinh=async(svg,w,h)=>{const i=new Image;i.src="data:image/svg+xml,"+encodeURIComponent(svg.replace("<svg ",`<svg width="${w}" height="${h}" `));await i.decode();return i};
export const anhNguoi=(o,w=400,h=640)=>hinh(N.nguoiXe(N.sach(o)),w,h);
export async function tamThe(o){ // ảnh vuông 1080 để làm ảnh đại diện
  o=N.sach(o);const c=document.createElement("canvas");c.width=c.height=1080;const x=c.getContext("2d");x.fillStyle=N.NEN[o.nen];x.fillRect(0,0,1080,1080);x.fillStyle="#ffffff38";for(let i=0;i<45;i++){const a=i*8*Math.PI/180;x.beginPath();x.moveTo(540,640);x.arc(540,640,1300,a,a+4*Math.PI/180);x.fill()}
  x.drawImage(await hinh(N.banThan(o),960,1051),60,38);return new Promise(r=>c.toBlob(r,"image/png"))}
