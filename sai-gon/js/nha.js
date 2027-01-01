// Trang chủ: bản đồ sống ở trên, rồi từng khúc cho thấy app làm được gì bằng số thật.
import {CAUHINH,LOAI,KIEU,CAP} from "./cauhinh.js";
import * as L from "./logic.js";
import * as K from "./kho.js";
import {LOGO} from "./hinh.js";
import * as Y from "./goiy.js";
import {luc,phutVN} from "./gio.js";
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const BUOIH={sang:"Sáng nay",trua:"Trưa nay",chieu:"Chiều nay",toi:"Tối nay"},HOI={an:"ăn gì?",choi:"đi đâu?",cafe:"uống gì?",free:"có gì miễn phí?"};
const T={i:0,sl:2,viec:"an"};   // cặp đang so, số người, việc đang gợi ý
export async function capSo(cap,sl,ct){const[A,B]=await Promise.all(cap.id.map(K.cho));if(!A||!B)return null;const a=K.gia(A),b=K.gia(B);if(a?.gia==null||b?.gia==null)return null;const c=L.ctChung(A.l,a,b,ct);return{A,B,a,b,ct:c,ta:L.tong(A.l,A,a,sl,c),tb:L.tong(B.l,B,b,sl,c)}}
export const html=(t,cg,b)=>`<section class="bo gy"><div class="kh"><div class="dongdau"><h2 id="gt">${BUOIH[b]} ăn gì?</h2><div class="chon" role="group" aria-label="Gợi ý việc gì">${Object.entries(Y.VIEC).map(([k,v],i)=>`<button data-viec="${k}" aria-pressed="${!i}">${v.ten}</button>`).join("")}</div><button class="nut" data-luot>Xem chỗ khác</button></div></div><div class="anhray" id="gr" aria-live="polite"></div></section>
<section class="thap"><div class="kh"><div class="chu"><h2 id="tc" aria-live="polite">Cùng một buổi, chênh bao nhiêu?</h2><div class="chon" role="group" aria-label="Chọn loại để so">${CAP.map((c,i)=>`<button data-cap="${i}" aria-pressed="${i===0}">${c.ten}</button>`).join("")}</div>
 <div class="hangso"><div class="dem"><button data-nguoi="-1" aria-label="Bớt">−</button><output id="tn"></output><button data-nguoi="1" aria-label="Thêm">+</button></div><a class="nut chinh" href="#/so" id="tl">So hai chỗ này</a></div><p id="tg"></p></div>
 <div class="pho" id="tp"></div></div></section>
<section class="tomau" id="dn"><img src="anh/trang.webp" alt="Trung tâm TP.HCM vẽ trắng đen như trang truyện" width="1600" height="1000" loading="lazy" decoding="async"><img class="sang" src="anh/mau.webp" alt="" width="1600" height="1000" loading="lazy" decoding="async"><div class="kh"><h2>Đi tới đâu,<br>có màu tới đó</h2><button class="nut chinh" data-batthu aria-pressed="false">Tô thử</button></div><small>Bản đồ © OpenStreetMap contributors</small></section>
<section class="goc"><div class="kh"><div class="vemau" id="vm"></div><div class="chu"><h2>Không biết giá thì ghi là chưa biết</h2><p>${cg} chỗ đã có giá, kèm trang gốc và ngày đọc. Không ai trả tiền để được lên trước.</p>
 <details><summary>Có mất tiền không?</summary><p>Không. Cũng không cần tạo tài khoản.</p></details><details><summary>Vì sao quán tôi tìm chưa có giá?</summary><p>Vì chưa thấy nguồn nào đủ rõ. Bản đồ có ${t.tong.toLocaleString("de-DE")} chỗ, giá được thêm dần, bắt đầu từ rạp phim và chỗ chơi.</p></details><details><summary>Vị trí của tôi có bị lưu không?</summary><p>Không. Khoảng cách tính ngay trên máy bạn.</p></details><details><summary>Quán đổi giá thì sao?</summary><p>Giá đọc quá 3 tháng sẽ có lời nhắc hỏi lại trước khi đi.</p></details><a class="nut chinh" href="#/hoikho">Câu hỏi thường gặp</a></div></div></section>
<section class="cai"><div class="kh"><div class="chu"><h2>Để sẵn trong điện thoại</h2><p>Không cần kho ứng dụng. Mất mạng vẫn xem được giá.</p><button class="nut chinh" data-cai>Cài lên màn hình chính</button></div><div class="may"><div><img src="anh/may-1.webp" alt="Màn hình xem vé Dinh Độc Lập" width="390" height="844" loading="lazy" decoding="async"></div><div><img src="anh/may-2.webp" alt="Màn hình so sánh hai chỗ" width="390" height="844" loading="lazy" decoding="async"></div></div></div></section>
<footer><div class="kh"><a class="hieu" href="#/">${LOGO}<span>Đi Lần Đầu</span></a><nav aria-label="Bảng giá"><b>Bảng giá TP.HCM</b><a href="gia/rap-phim/">Vé xem phim</a><a href="gia/ca-phe/">Cà phê</a><a href="gia/mon-binh-dan/">Cơm, phở, gà rán</a><a href="gia/buffet/">Buffet</a><a href="gia/vui-choi/">Bảo tàng, công viên</a><a href="gia/phong-gym/">Phòng gym</a><a href="gia/hoc-tieng/">Học tiếng</a></nav><nav aria-label="Về trang này"><b>Về trang này</b><a href="#/nguon">Giá lấy từ đâu</a><a href="#/nguon">Quyền riêng tư</a><a href="#/hoikho">Câu hỏi thường gặp</a>${CAUHINH.trangFacebook?`<a href="https://m.me/${encodeURIComponent(CAUHINH.trangFacebook)}" target="_blank" rel="noopener">Dành cho chủ quán</a>`:""}<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">Bản đồ © OpenStreetMap contributors</a></nav></div></footer>`;
export function song(goc,S,{cai,hinhThe,giaCo,p1,goiY}){const $=s=>goc.querySelector(s);let lan=0,lanG=0;
  const thap=async()=>{const n=++lan,c=CAP[T.i],x=await capSo(c,T.sl,S.ct);if(!x||n!==lan||!$("#tp"))return;const max=Math.max(x.ta,x.tb),lech=Math.abs(x.ta-x.tb),l=x.A.l,kho=x.a.tu||x.b.tu;
    $("#tc").textContent=`${T.sl} ${c.viec}, chênh ${L.tien(lech)}`;$("#tn").textContent=`${T.sl} ${LOAI[l].nguoi}`;$("#tl").href=`#/so/${x.A.id}/${x.B.id}`;$('[data-nguoi="-1"]').disabled=T.sl<=1;$('[data-nguoi="1"]').disabled=T.sl>=9;
    $("#tg").textContent=`${KIEU[x.A._kieu]?.gia||LOAI[l].gia}${x.a.gia2!=null||x.b.gia2!=null?(x.ct?", cuối tuần":", ngày thường"):""}.${kho?" Có chỗ mới biết mức thấp nhất.":""}`;
    if(!$("#tp").children.length)$("#tp").innerHTML="<a><em></em><b></b><span></span><i></i></a>".repeat(2);
    [[x.A,x.ta],[x.B,x.tb]].forEach(([p,t],i)=>{const e=$("#tp").children[i];e.href="#/cho/"+p.id;e.className=t<=Math.min(x.ta,x.tb)?"re":"";e.children[0].textContent=lech?(t<Math.max(x.ta,x.tb)?"Rẻ hơn":"Đắt hơn"):"Bằng nhau";e.children[1].textContent=L.tien(t);e.children[2].textContent=p.t;e.children[3].style.height=Math.max(10,(innerWidth<900?64:70)*t/max)+"%"})};
  // Dải gợi ý theo giờ này: mỗi món, mỗi hãng một chỗ, bấm Lượt khác là ra chỗ mới
  const goi=async()=>{const n=++lanG,v=T.viec,ds=await goiY(v);if(n!==lanG||!$("#gr"))return;
    $("#gr").innerHTML=ds.map((c,i)=>{const p=p1(c),g=giaCo(c),t=luc(c.mo,phutVN()),gu=(K.toi.gu[Y.nhomCua(c)]||0)>=2,x=gu?"Bạn hay chọn":S.vt?`Cách ${L.km(L.xa(c,S.vt))}`:t?.mo?t.chu:[c.nhan&&c.nhan[0].toUpperCase()+c.nhan.slice(1),c.q].filter(Boolean).join(", ");
      return`<a class="anhthe" href="#/cho/${c.id}" style="--i:${i}">${hinhThe(c)}<span><b>${esc(c.t)}</b>${esc(x)}</span><em>${p===0?"0đ":(g.tu?"<small>từ</small> ":"")+L.gon(p)}</em></a>`}).join("")+`<a class="anhthe het" href="#/${{an:"an",cafe:"cafe"}[v]||"choi"}"><b>Tự xem hết</b></a>`;$("#gr").scrollLeft=0};
  S.goiLai=()=>goi().catch(()=>{}); // đổi dịp đi thì dải gợi ý đổi theo
  const mau=async()=>{const c=await K.cho("v1772cc0"),g=K.gia(c);if(!$("#vm"))return;let h="";try{h=new URL(g.nguon).hostname.replace(/^www\./,"")}catch{}
    $("#vm").innerHTML=`<a href="#/cho/${c.id}"><b>${esc(c.t)}</b><span>${esc(c.q)}</span><dl><div><dt>Nguồn</dt><dd>${esc(h)}</dd></div><div><dt>Đọc ngày</dt><dd>${g.ngay.split("-").reverse().join("/")}</dd></div></dl><strong>${L.tien(g.gia)}<small>một vé</small></strong></a>`};
  goc.onclick=e=>{const n=e.target.closest("button");if(!n)return;const d=n.dataset;
    const bam=k=>goc.querySelectorAll(`[data-${k}]`).forEach(b=>b.setAttribute("aria-pressed",b===n));
    if(d.cap){T.i=+d.cap;T.sl=CAP[T.i].sl;bam("cap");thap()}else if(d.nguoi){T.sl=Math.max(1,Math.min(9,T.sl+ +d.nguoi));thap()}else if(d.viec){T.viec=d.viec;bam("viec");$("#gt").textContent=`${$("#gt").textContent.split(" ").slice(0,2).join(" ")} ${HOI[d.viec]}`;goi().catch(()=>{})}else if("luot" in d)goi().catch(()=>{})
    else if("batthu" in d){const x=$("#dn").classList.toggle("bat");n.setAttribute("aria-pressed",x);n.textContent=x?"Xóa màu":"Tô thử"}
    else if("cai" in d)cai()};
  T.i=0;T.sl=CAP[0].sl;T.viec="an";
  const loi=()=>{};   // mất mạng: trang chủ vẫn dùng được, chỉ thiếu khúc này
  return Promise.all([thap().catch(loi),goi().catch(loi),mau().catch(loi)])}
