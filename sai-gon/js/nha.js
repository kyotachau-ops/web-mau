// Trang chủ: bản đồ sống ở trên, rồi từng khúc cho thấy app làm được gì bằng số thật.
import {CAUHINH,LOAI,THU_TU,CAP,BO} from "./cauhinh.js";
import * as L from "./logic.js";
import * as K from "./kho.js";
import {HINH,NUT,LOGO} from "./hinh.js";
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const T={i:0,sl:2,bo:0};   // cặp đang so, số người, bộ sưu tập
export async function capSo(cap,sl,ct){const[A,B]=await Promise.all(cap.id.map(K.cho));if(!A||!B)return null;const a=K.gia(A),b=K.gia(B);if(a?.gia==null||b?.gia==null)return null;const c=L.ctChung(A.l,a,b,ct);return{A,B,a,b,ct:c,ta:L.tong(A.l,A,a,sl,c),tb:L.tong(B.l,B,b,sl,c)}}
export const html=(t,cg)=>`<section class="hero"><div class="kh"><h1>Hôm nay đi đâu?</h1>
 <a class="otim" href="#/tim">${NUT.tim}<span>Tìm quán, rạp, phòng gym</span><b>Tìm</b></a>
 <div class="luoi">${THU_TU.map(l=>{const a=t.loai[l];return `<a class="o" style="--m:${LOAI[l].mau}" href="#/${l}">${HINH[l]}<b>${LOAI[l].ten}</b><span>${a.tu===0?"có miễn phí":"từ "+L.gon(a.tu)}</span></a>`}).join("")}</div>
 <a class="nut chinh" href="#/chon">Chọn giúp tôi</a></div></section>
<section class="thap"><div class="kh"><div class="chu"><h2 id="tc" aria-live="polite">Cùng một buổi, chênh bao nhiêu?</h2><div class="chon" role="group" aria-label="Chọn loại để so">${CAP.map((c,i)=>`<button data-cap="${i}" aria-pressed="${i===0}">${c.ten}</button>`).join("")}</div>
 <div class="hangso"><div class="dem"><button data-nguoi="-1" aria-label="Bớt">−</button><output id="tn"></output><button data-nguoi="1" aria-label="Thêm">+</button></div><a class="nut dam" href="#/so" id="tl">So kỹ hai chỗ này</a></div><p id="tg"></p></div>
 <div class="pho" id="tp"></div></div></section>
<section class="bo"><div class="kh"><div class="dongdau"><h2>Cuối tuần này</h2><div class="chon" role="group" aria-label="Chọn kiểu đi chơi">${BO.map((b,i)=>`<button data-bo2="${i}" aria-pressed="${i===0}">${b.ten}</button>`).join("")}</div></div></div><div class="anhray" id="br"></div></section>
<section class="den" id="dn"><img src="anh/den-tat.webp" alt="Trung tâm TP.HCM ban đêm, chưa bật đèn" width="1600" height="900" loading="lazy" decoding="async"><img class="sang" src="anh/den-bat.webp" alt="" width="1600" height="900" loading="lazy" decoding="async"><div class="kh"><h2>Đi tới đâu, đèn sáng tới đó</h2><button class="nut chinh" data-batthu aria-pressed="false">Bật thử</button></div><small>Bản đồ © OpenStreetMap contributors</small></section>
<section class="goc"><div class="kh"><div class="vemau" id="vm"></div><div class="chu"><h2>Không biết giá thì ghi là chưa biết</h2><p>${cg} chỗ đã có giá, kèm trang gốc và ngày đọc. Không ai trả tiền để được lên trước.</p>
 <details><summary>Có mất tiền không?</summary><p>Không. Cũng không cần tạo tài khoản.</p></details><details><summary>Sao quán tôi tìm chưa có giá?</summary><p>Vì chưa thấy nguồn nào đủ rõ. Bản đồ có ${t.tong.toLocaleString("de-DE")} chỗ, giá được thêm dần, bắt đầu từ rạp phim và chỗ chơi.</p></details><details><summary>Vị trí của tôi có bị lưu không?</summary><p>Không. Khoảng cách tính ngay trên máy bạn.</p></details><details><summary>Quán đổi giá thì sao?</summary><p>Giá đọc quá 3 tháng sẽ có lời nhắc hỏi lại trước khi đi.</p></details></div></div></section>
<section class="cai"><div class="kh"><div class="chu"><h2>Để sẵn trong điện thoại</h2><p>Không cần kho ứng dụng. Mất mạng vẫn xem được giá.</p><button class="nut dam" data-cai>Cài lên màn hình chính</button></div><div class="may"><div><img src="anh/may-1.webp" alt="Màn hình xem vé Dinh Độc Lập" width="390" height="844" loading="lazy" decoding="async"></div><div><img src="anh/may-2.webp" alt="Màn hình so sánh hai chỗ" width="390" height="844" loading="lazy" decoding="async"></div></div></div></section>
<footer><div class="kh"><a class="hieu" href="#/">${LOGO}<span>Đi Lần Đầu</span></a><nav aria-label="Bảng giá"><b>Bảng giá TP.HCM</b><a href="gia/rap-phim/">Vé xem phim</a><a href="gia/ca-phe/">Cà phê</a><a href="gia/buffet/">Buffet</a><a href="gia/vui-choi/">Bảo tàng, công viên</a><a href="gia/phong-gym/">Phòng gym</a><a href="gia/hoc-tieng/">Học tiếng</a></nav><nav aria-label="Về trang này"><b>Về trang này</b><a href="#/nguon">Giá lấy từ đâu</a><a href="#/nguon">Quyền riêng tư</a>${CAUHINH.trangFacebook?`<a href="https://m.me/${encodeURIComponent(CAUHINH.trangFacebook)}" target="_blank" rel="noopener">Dành cho chủ quán</a>`:""}<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">Bản đồ © OpenStreetMap contributors</a></nav></div></footer>`;
export function song(goc,S,{bao,cai}){const $=s=>goc.querySelector(s);let lan=0;
  const thap=async()=>{const n=++lan,c=CAP[T.i],x=await capSo(c,T.sl,S.ct);if(!x||n!==lan||!$("#tp"))return;const max=Math.max(x.ta,x.tb),lech=Math.abs(x.ta-x.tb),l=x.A.l,kho=x.a.tu||x.b.tu;
    $("#tc").textContent=`${T.sl} ${c.viec}, chênh ${L.tien(lech)}`;$("#tn").textContent=`${T.sl} ${LOAI[l].nguoi}`;$("#tl").href=`#/so/${x.A.id}/${x.B.id}`;$('[data-nguoi="-1"]').disabled=T.sl<=1;$('[data-nguoi="1"]').disabled=T.sl>=9;
    $("#tg").textContent=`${LOAI[l].gia}${x.a.gia2!=null||x.b.gia2!=null?(x.ct?", cuối tuần":", ngày thường"):""}.${kho?" Có chỗ mới biết mức thấp nhất.":""}`;
    if(!$("#tp").children.length)$("#tp").innerHTML="<a><b></b><span></span><i></i></a>".repeat(2);
    [[x.A,x.ta],[x.B,x.tb]].forEach(([p,t],i)=>{const e=$("#tp").children[i];e.href="#/cho/"+p.id;e.className=t<=Math.min(x.ta,x.tb)?"re":"";e.children[0].textContent=L.tien(t);e.children[1].textContent=p.t;e.children[2].style.height=Math.max(12,100*t/max)+"%"})};
  const bo=async()=>{const j=await K.nap("choi");if(!$("#br"))return;$("#br").innerHTML=BO[T.bo].id.map(i=>j.theo.get(i)).filter(Boolean).map(c=>{const a=S.anh?.[c.id],g=K.gia(c),p=L.donGia(g,S.ct);return a?`<a class="anhthe" href="#/cho/${c.id}"><img src="anh/${esc(a.f)}" alt="" loading="lazy" decoding="async"><small>Ảnh: ${esc(a.au)}, ${esc(a.lic)}</small><span><b>${esc(c.t)}</b>${esc(c.q)}</span><em>${p===0?"0đ":L.gon(p)}</em></a>`:""}).join("")+`<a class="anhthe het" href="#/choi"><b>Xem cả ${j.cho.length} chỗ chơi</b></a>`;$("#br").scrollLeft=0};
  const mau=async()=>{const c=await K.cho("v1772cc0"),g=K.gia(c);if(!$("#vm"))return;let h="";try{h=new URL(g.nguon).hostname.replace(/^www\./,"")}catch{}
    $("#vm").innerHTML=`<a href="#/cho/${c.id}"><b>${esc(c.t)}</b><span>${esc(c.q)}</span><dl><div><dt>Nguồn</dt><dd>${esc(h)}</dd></div><div><dt>Đọc ngày</dt><dd>${g.ngay.split("-").reverse().join("/")}</dd></div></dl><strong>${L.tien(g.gia)}<small>một vé</small></strong></a>`};
  goc.onclick=e=>{const n=e.target.closest("button");if(!n){if(e.target.closest(".hero")&&!e.target.closest("a,h1"))S.map?.cham(e.clientX,e.clientY);return}const d=n.dataset;
    const bam=k=>goc.querySelectorAll(`[data-${k}]`).forEach(b=>b.setAttribute("aria-pressed",b===n));
    if(d.cap){T.i=+d.cap;T.sl=CAP[T.i].sl;bam("cap");thap()}else if(d.nguoi){T.sl=Math.max(1,Math.min(9,T.sl+ +d.nguoi));thap()}else if(d.bo2){T.bo=+d.bo2;bam("bo2");bo()}
    else if("batthu" in d){const x=$("#dn").classList.toggle("bat");n.setAttribute("aria-pressed",x);n.textContent=x?"Tắt đèn":"Bật thử"}
    else if("cai" in d)cai()};
  T.i=0;T.sl=CAP[0].sl;T.bo=0;
  const loi=()=>{};   // mất mạng: trang chủ vẫn dùng được, chỉ thiếu khúc này
  return Promise.all([thap().catch(loi),(S.hoiAnh||Promise.resolve()).then(bo).catch(loi),mau().catch(loi)])}
