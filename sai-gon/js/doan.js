// Bên nào rẻ hơn? Hai chỗ có thật, giấu giá, bấm một bên thì lật.
import {LOAI,THU_TU} from "./cauhinh.js";
import * as L from "./logic.js";
import {banThan} from "./nhanvat.js";
import {tem} from "./tem.js";
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
// cap: hai chỗ. gia: hai số. chon: 0, 1 hoặc null khi chưa đoán
export function html(cap,gia,{chon,chuoi,nv,hinh,viec,mon}){const re=gia[0]<gia[1]?0:1,xong=chon!=null,dung=chon===re;
 return`<div class="dsan${xong?dung?" dung":" sai":""}"><h2 aria-live="polite">${!xong?"Bên nào rẻ hơn?":dung?chuoi>2?`Đúng ${chuoi} câu liền!`:"Chính xác!":"Chưa đúng!"}</h2><p class="dviec">${xong?`Chênh ${L.tien(Math.abs(gia[0]-gia[1]))}`:esc(viec)}</p>
 <div class="dnv" aria-hidden="true">${banThan({...nv,ban:0,cam:0,...(!xong?{mat:3,mieng:3}:dung?{mat:1,mieng:1}:{mat:4,mieng:4})})}</div>
 <div class="dhai">${cap.map((c,i)=>`<button class="dben${xong?i===re?" re":" dat":""}" data-doan="${i}" ${xong?"disabled":""} style="--m:${LOAI[c.l].mau}"><span class="khinh">${hinh(c)||tem(c.l)}</span><b>${esc(c.t)}</b><span class="dq">${esc(mon[i]||c.q)}</span><em>${xong?gia[i]?L.gon(gia[i]):"0đ":"?"}</em></button>`).join("")}<i class="vs" aria-hidden="true">VS</i></div></div>
 <div class="dchan">${xong?`<div class="hang2"><button class="nut" data-thach>Đố bạn bè</button><button class="nut chinh" data-caunua>Câu nữa</button></div><a class="dky" href="#/so/${cap[0].id}/${cap[1].id}">So kỹ hai chỗ này</a>`
 :`<p>Hoặc tự chọn hai chỗ để so</p><nav class="dloai" aria-label="Tự chọn hai chỗ để so">${THU_TU.map(k=>`<a href="#/${k}" style="--m:${LOAI[k].mau}">${tem(k)}<span>${LOAI[k].ten}</span></a>`).join("")}</nav>`}</div>`}
