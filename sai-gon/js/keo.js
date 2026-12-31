// Lên kèo: màn đặt kèo ở trang chủ và ba vé được gắp ra.
import {LOAI} from "./cauhinh.js";
import * as L from "./logic.js";
import {banThan,sach,MAC,CHAM,matCham} from "./nhanvat.js";
import {moNv,ketQua} from "./nhom.js";
import {tem} from "./tem.js";
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export const TO=[1e5,15e4,2e5,3e5,5e5],DONG=10;
const BAN=[{},{da:0,kieu:3,toc:1,mu:2,ao:3,mauao:3,mat:3},{da:2,kieu:2,toc:5,mat:2,mieng:2,ao:5,mauao:5},{da:0,mu:5,mat:1,ao:1,mauao:1},{da:3,kieu:5,toc:0,mu:4,ao:4,mauao:2},{da:1,kieu:4,toc:6,phu:1,ao:6,mauao:4}].map(x=>sach({...MAC,...x,ban:0}));
const LOP=[3,2,4,1,5,0];
export const nhom=(n,nv)=>[nv?{...sach(nv),ban:0}:BAN[0],...BAN.slice(1)].slice(0,n).map((o,i)=>`<${i?"i":'a href="#/nhanvat" aria-label="Đổi dáng nhân vật của bạn"'} style="--i:${i};--z:${LOP[i]}">${banThan(o)}</${i?"i":"a"}>`).join("");
export const hero=(k,nv,quans)=>`<section class="hero dat"><div class="kdau"><h1>Kèo này mấy đứa?</h1><div class="kban b${Math.min(6,k.n)}">${nhom(k.n,nv)}</div></div>
 <div class="kgiay"><div class="khang"><div class="kdem"><button data-kn="-1" aria-label="Bớt một người"${k.n<2?" disabled":""}>−</button><output aria-live="polite">${k.n} người</output><button data-kn="1" aria-label="Thêm một người"${k.n>=DONG?" disabled":""}>+</button></div>
 <label class="kkhu"><span class="an">Đi quanh đâu</span><select data-khu><option value="">Đâu cũng được</option><option value="gan"${k.khu==="gan"?" selected":""}>Gần tôi</option>${quans.map(q=>`<option${k.khu===q?" selected":""}>${esc(q)}</option>`).join("")}</select></label></div>
 <h2 id="kbn">Mỗi đứa bao nhiêu?</h2><div class="kto" role="group" aria-labelledby="kbn">${TO.map((b,i)=>`<button data-kb="${b}" aria-pressed="${k.b===b}" style="--g:${(i-2)*4}deg;--h:${Math.abs(i-2)*3}px">${L.gon(b)}</button>`).join("")}</div>
 <button class="nut chinh" data-lenkeo>Lên kèo!</button></div></section>`;
// k: ba chỗ. hinh: ảnh của thẻ. tha: true thả cả ba, số là chỉ một vé vừa đổi
export function man(k,gia,{n,b,ct,hinh,tha}){const p=k.map(c=>L.donGia(gia[c.l][c.g],ct)),t=p.reduce((x,y)=>x+y,0),tu=k.some(c=>gia[c.l][c.g].tu),con=b==null?null:b-t,cu=k.some(c=>ct&&L.thieuCT(c.l,gia[c.l][c.g]));
  return`<div class="ktong"><p>Mỗi đứa mang</p><strong>${L.tien(t)}</strong>${b?`<div class="kthanh"><i style="width:${Math.min(100,t/b*100)}%"></i></div>`:""}<p class="nho">${con==null?"":con>0?`Còn dư ${L.tien(con)}. `:con<0?`Quá ${L.tien(-con)}. `:"Vừa khít. "}${n>1?`${n} người ${L.tien(t*n)}${tu?", mức thấp nhất":""}`:tu?"Mức thấp nhất":""}</p></div>
 <div class="kduong">${k.map((c,i)=>{const h=hinh(c),x=c.nhan||(c._kieu==="buf"?"buffet":LOAI[c.l].ten);return`${i?`<span class="kkm">${L.km(L.xa(k[i-1],c))}</span>`:""}<article class="kve${tha===true||tha===i?" tha":""}" style="--m:${LOAI[c.l].mau};--t:${tha===true?i*.2:0}s"><a class="khinh" href="#/cho/${c.id}" tabindex="-1" aria-hidden="true">${h||tem(c.l)}</a><div class="kchu"><a href="#/cho/${c.id}"><b>${esc(c.t)}</b><span>${esc(x[0].toUpperCase()+x.slice(1))}, ${esc(c.q)}</span></a><button data-doive="${i}">Đổi chỗ khác<span class="an"> thay ${esc(c.t)}</span></button></div><em>${gia[c.l][c.g].tu&&p[i]?"<small>từ</small>":""}${p[i]?L.gon(p[i]):"0đ"}</em></article>`}).join("")}</div>
 <p class="kghi">Xem giờ mở cửa trước khi đi.${cu?" Vé phim đang tính giá ngày thường.":""} <a href="${esc(L.chiDuongKeo(k))}" target="_blank" rel="noopener">Đường đi cả ba chỗ</a></p>
 <div class="kchan"><button class="nut" data-gaplai>Gắp lại hết</button><button class="nut chinh" data-ruke>Rủ cả nhóm</button></div>`}
// ---- phòng bình chọn
const TRALOI=[[3,"Đi liền"],[2,"Sao cũng được"],[1,"Bận rồi"]];
export function phong(k,gia,{ct,hinh}){const p=k.map(c=>L.donGia(gia[c.l][c.g],ct)),tu=k.some(c=>gia[c.l][c.g].tu);return`<div class="kba">${k.map((c,i)=>`<a href="#/cho/${c.id}" style="--m:${LOAI[c.l].mau}"><span class="khinh">${hinh(c)||tem(c.l)}</span><b>${esc(c.t)}</b><em>${gia[c.l][c.g].tu&&p[i]?"<small>từ</small>":""}${p[i]?L.gon(p[i]):"0đ"}</em></a>`).join("")}</div>
 <p class="kmoi"><strong>${L.tien(p.reduce((a,b)=>a+b,0))}</strong> mỗi đứa${tu?", mức thấp nhất":""}</p><div id="knhom"><p class="kcho" role="status">Đang xem ai đi…</p></div>`}
export function phieu(ds,n,{doiY,loi,duong}){if(!ds)return`<div class="kcho"><p role="status">${loi?"Chưa tải được phiếu. Kiểm tra mạng rồi thử lại.":"Đang xem ai đi…"}</p><button class="nut chinh" data-napphieu>Thử lại</button></div>`;
 const q=ketQua(ds,n),toi=ds.find(x=>x[2]),hoi=!toi||doiY,ten=v=>TRALOI.find(x=>x[0]===v)[1];
 const t=q.kq==="chot"?"Chốt kèo!":q.kq==="toang"?"Kèo toang!":hoi?"Đi không?":`Chờ ${q.con} đứa`;
 return`<h2 class="${q.kq}" role="status">${t}</h2><ul class="kmat${q.N>6?" nho":""}">${ds.map(x=>`<li style="--k:${CHAM[x[0]].mau}"${x[2]?' class="kminh"':""}><i role="img" aria-label="${x[2]?"Bạn: ":""}${ten(x[0])}">${matCham(moNv(x[1]),x[0])}</i>${x[2]?"<span>Bạn</span>":""}</li>`).join("")}${Array.from({length:q.con},(_,i)=>`<li class="cho2"><i ${i?'aria-hidden="true"':`role="img" aria-label="Còn ${q.con} người chưa trả lời"`}>?</i></li>`).join("")}</ul>
 ${hoi?`<div class="kbau" role="group" aria-label="${q.kq==="chot"?"Bạn đi không?":"Đi không?"}">${TRALOI.map(([v,c])=>`<button data-bau="${v}" aria-pressed="${toi?.[0]===v}" style="--k:${CHAM[v].mau}">${matCham(BAN[0],v)}<b>${c}</b></button>`).join("")}</div>`
  :`<p class="kdoi">Bạn chọn ${ten(toi[0])}. <button data-doiy>Đổi ý</button><a href="#/nhanvat">Đổi mặt</a></p><div class="kchan">${q.kq==="chot"?`<button class="nut" data-guilai>Gửi lại link</button><a class="nut chinh" href="${esc(duong)}" target="_blank" rel="noopener">Chỉ đường</a>`:q.kq==="toang"?`<button class="nut" data-guilai>Gửi lại link</button><a class="nut chinh" href="#/">Lên kèo khác</a>`:`<a class="nut" href="#/">Kèo khác</a><button class="nut chinh" data-guilai>Gửi lại link</button>`}</div>`}`}
