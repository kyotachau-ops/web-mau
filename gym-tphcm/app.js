const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const vnd=n=>Math.round(n).toLocaleString("vi-VN")+"đ",thuong=s=>s.charAt(0).toLowerCase()+s.slice(1);
const em=matchMedia("(prefers-reduced-motion:reduce)");
const IC={dau:'<path d="M12 21s7-6.2 7-11.500A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.300"/>',xe:'<circle cx="5.500" cy="16.500" r="3"/><circle cx="18.500" cy="16.500" r="3"/><path d="M8.500 16.500h5l2.500-6h-6l-3 3M16 10.500L14.500 7H12M16 10.500l2.500 6"/>',thu:'<path d="M4 8h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4zM14 8v2M14 13v1M14 17v1"/>',co:'<path d="M5 12.500l4.500 4.500L19 7.500"/>',biet:'<path d="M12 4l9 16H3zM12 10v4.500M12 17.300v.1"/>',hop:'<circle cx="12" cy="8" r="3.500"/><path d="M5 20c.5-4 3.300-6 7-6s6.500 2 7 6"/>'};
const svg=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;
const QUAN=["Quận 1","Quận 2","Quận 3","Quận 4","Quận 5","Quận 6","Quận 7","Quận 8","Quận 9","Quận 10","Quận 11","Quận 12","Bình Chánh","Bình Tân","Bình Thạnh","Gò Vấp","Nhà Bè","Phú Nhuận","Tân Bình","Tân Phú","Thủ Đức"].filter(q=>GYMS.some(g=>g.cn.some(c=>c[2]===q)));
const st={kv:"",khuya:false,nu:false,i:0,goi:0,ds:[],ghim:null};
const h=x=>{const g=Math.floor(x),p=Math.round((x-g)*60);return g+"h"+(p?String(p).padStart(2,"0"):"")};
const gio=c=>c[3]===undefined?"Giờ mở chưa ghi":c[3]===0&&c[4]===24?"Mở 24/24":`${h(c[3])} đến ${h(c[4])}`;
const cnCua=g=>g.cn.filter(c=>(!st.kv||c[2]===st.kv)&&(!st.nu||c[5]?.w)&&(!st.khuya||(c[3]===0&&c[4]===24)));
function goiCua(g){if(!g.plans.length)return[];const cn=cnCua(g),ds=g.plans.map(p=>({ten:g.id==="cf"?"8 buổi":p.m+" tháng",p:p.m===1?Math.min(...cn.map(c=>c[5]?.p1||p.p)):p.p,m:p.m,n:p.n}));
  if(g.camket)ds.push({ten:"Cả hợp đồng",p:ds[0].p*g.camket,m:g.camket});return ds}
const mot=g=>goiCua(g)[0]?.p??null;
function luuY(g){const cn=cnCua(g),a=[];if(g.cong)a.push(`Chưa gồm ${g.cong}.`);if(g.khoang)a.push(g.khoang);if(g.camket)a.push(`Trả từng tháng nhưng phải ký hợp đồng ${g.camket} tháng.`);if(g.plans.length&&new Set(cn.map(c=>c[5]?.p1||g.plans[0].p)).size>1)a.push("Giá gói 1 tháng tùy chi nhánh. Đây là mức thấp nhất, xem từng chỗ ở mục Ở đâu.");return a}

let san=null;
async function moSan(){try{const M=await import("./ta.js");await Promise.race([document.fonts.load("700 80px BC","5 TRIỆU"),new Promise(r=>setTimeout(r,2500))]);san=M.taoSan($("#c"),$("#san"))}catch(e){console.warn("Không mở được 3D",e);$("#c").hidden=true;san=phang()}}
// Máy không mở được 3D thì vẽ phẳng
function phang(){const DIA=[[5e6,"#d3202d",96,16],[2e6,"#1b5fd6",86,14],[1e6,"#f4f4ef",72,12],[5e5,"#179a55",56,11],[1e5,"#0c1216",38,8]],o=document.createElement("div");o.style.cssText="position:absolute;inset:0 56px";$("#san").prepend(o);const ve=t=>{let c=Math.round(t/1e5)*1e5,x=60,s="";DIA.forEach(([v,m,h,w])=>{while(c>=v){s+=`<rect x="${x}" y="${50-h/2}" width="${w}" height="${h}" rx="3" fill="${m}"/>`;x+=w+2;c-=v}});o.innerHTML=`<svg class="phang" viewBox="0 0 300 100"><rect y="46" width="300" height="8" rx="3" fill="#97a4ab"/><rect x="50" y="38" width="8" height="24" rx="2" fill="#6c7a82"/>${s}</svg>`};return{don:{dat:ve},so(){},nghi(){},ban:()=>0}}

let soCu=0,raf=0;
function demTien(den){cancelAnimationFrame(raf);const o=$("#tien"),tu=soCu,t0=performance.now();soCu=den;if(em.matches){o.textContent=vnd(den);return}
  const f=t=>{const u=Math.min(1,(t-t0)/900),e=1-Math.pow(1-u,4);o.textContent=vnd(u===1?den:Math.round((tu+(den-tu)*e)/1000)*1000);if(u<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}
const nen=t=>document.body.dataset.nen=t>=5e6?"nang":t>=9e5?"vua":"nhe";

function loc(giu){const id=giu&&st.ds[st.i]?.id;const co=GYMS.filter(g=>cnCua(g).length);co.sort((a,b)=>(mot(a)??1e12)-(mot(b)??1e12));st.ds=co;st.i=Math.max(0,co.findIndex(g=>g.id===id));st.goi=0;
  if(st.ghim&&!co.some(g=>g.id===st.ghim))boGhim();
  $("#t-kv").textContent=(st.kv||"Cả thành phố")+(st.khuya?", 24/24":"")+(st.nu?", khu nữ":"")}
function ve(){
  const g=st.ds[st.i],body=document.body;body.classList.remove("intro");if(!g)return;
  const G=goiCua(g),p=G[st.goi],y=luuY(g);
  $("#ten").textContent=g.ten;
  $("#tien").classList.toggle("dai",!!p&&p.p>=1e7);if(p){$("#nhan").textContent=st.goi&&G[st.goi].m===g.camket?`Tổng cam kết ${g.camket} tháng`:G.length>1&&!st.goi?"Hôm nay đưa":"Đưa trước";demTien(p.p);nen(p.p);san?.don.dat(p.p)}
  else{cancelAnimationFrame(raf);soCu=0;$("#nhan").textContent="Trang của phòng";$("#tien").textContent="Chưa rõ giá";nen(0);san?.don.dat(0)}
  $("#tien").style.fontSize=p?"":"clamp(3.25rem,15vw,6rem)";
  const L=$("#luuy");L.hidden=!(y.length||(!p&&g.tu));
  $("#goi").innerHTML=p?G.map((x,i)=>`<button type="button" data-goi="${i}" aria-pressed="${i===st.goi}" aria-label="Gói ${esc(x.ten)}">${i===st.goi?esc(x.ten):esc(x.ten.replace(" tháng",""))}</button>`).join(""):`<button type="button" data-mo="bao">Báo giá giúp</button>`;
  const S=$("#so");S.hidden=!p||(st.ghim===g.id);S.textContent=st.ghim?"Chọn chỗ nào?":"Để so";S.classList.toggle("chot",!!st.ghim);
  $("#dock").innerHTML=[["dau","Ở đâu"],["xe","Gửi xe"],["thu","Tập thử"],["co","Có gì"],["biet","Coi chừng"],["hop","Hợp ai"]].map(([k,t])=>`<button type="button" data-mo="${k}"${k==="biet"?' class="tb"':""}><i>${svg(k)}</i>${t}</button>`).join("");
  $("#vach").innerHTML=st.ds.map((_,i)=>`<span class="${i===st.i?"on":""}"></span>`).join("");
  $("#doc").textContent=`${g.ten}, ${p?p.ten+" "+vnd(p.p):"chưa rõ giá"}. Phòng ${st.i+1} trên ${st.ds.length}.`;
  history.replaceState(null,"","#"+g.id)}
function qua(d){if(document.body.classList.contains("intro"))return vao();if(!st.ds.length)return;st.i=(st.i+d+st.ds.length)%st.ds.length;st.goi=0;ve()}
function boGhim(){st.ghim=null;$("#ghim").hidden=true;san?.so(null)}
function ghim(){const g=st.ds[st.i];st.ghim=g.id;$("#g-ten").textContent=g.ten;$("#g-tien").textContent=vnd(mot(g));$("#ghim").hidden=false;san?.so(mot(g));qua(1)}
function vao(){loc();ve()}

const nguon=g=>`<p class="nguon">Nguồn: <a href="${g.web}" target="_blank" rel="noopener">trang của phòng</a>${g.chinhsach?`, <a href="${g.chinhsach}" target="_blank" rel="noopener">chính sách hoàn phí</a>`:""}${g.tin?`, <a href="${g.tin}" target="_blank" rel="noopener">tin Tuổi Trẻ</a>`:""}. Tra ngày ${NGAY_TRA}.</p>`;
const li=a=>`<ul class="ds">${a.map(x=>`<li>${x}</li>`).join("")}</ul>`;
const TAM={
 dau:g=>[`${cnCua(g).length} chỗ`,li(cnCua(g).map(c=>`<a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c[1]+", "+c[2]+", TP.HCM")}" target="_blank" rel="noopener">${esc(c[1])}</a><small>${esc(c[2])}. ${gio(c)}${c[5]?.p1?`. 1 tháng ${vnd(c[5].p1)}`:""}${c[5]?.w?". Có khu nữ":""}${c[5]?.n?`. <b>${esc(c[5].n)}</b>`:""}</small>`))],
 xe:g=>["Gửi xe",`<p class="lon">${esc(g.xe||"Trang không ghi. Nhớ hỏi trước.")}</p>`+nguon(g)],
 thu:g=>["Tập thử",`<p class="lon">${esc(g.thu||"Trang không ghi. Nhớ hỏi trước.")}</p>`+nguon(g)],
 co:g=>["Có gì",li(g.co.map(esc))+nguon(g)],
 biet:g=>["Coi chừng",li(g.biet.map(esc))+nguon(g)],
 hop:g=>["Hợp ai",`<p class="lon">Hợp: ${esc(thuong(g.hop))}.</p><p class="lon">Không hợp: ${esc(thuong(g.khonghop))}.</p>`],
 luuy:g=>["Lưu ý về giá",li([...luuY(g),g.plans.length?"":g.tu].filter(Boolean).map(esc))+nguon(g)],
 so:g=>{const a=GYMS.find(x=>x.id===st.ghim),[n,k]=[a,g].sort((x,y)=>(x.camket?1:0)-(y.camket?1:0)||mot(x)-mot(y)),ch=Math.abs(mot(k)-mot(n)),thu=k.mienphi&&ch<=1e5;
   return[thu?`Thử ${k.ten} trước`:`Bắt đầu ở ${n.ten}`,`<p class="lon">${thu?`Có ${k.mienphi}. Tháng đầu hai nơi chỉ chênh ${vnd(ch)}.`:n.mienphi?`Có ${n.mienphi}, rồi mới phải đưa ${vnd(mot(n))}.`:k.camket&&!n.camket?`Không phải ký hợp đồng ${k.camket} tháng.`:ch?`Tháng đầu nhẹ hơn ${vnd(ch)}. Không hợp thì bỏ cũng ít tiếc.`:"Tháng đầu hai nơi bằng tiền. Chọn chỗ gần nhà hơn."}</p>`+li([n,k].map(x=>`<b>${esc(x.ten)}</b>: ${esc(thuong(x.hop))}<small>Không hợp: ${esc(thuong(x.khonghop))}</small>`))]},
 loc:()=>["Tập ở đâu?",`<div class="cs"><button type="button" data-kv="" aria-pressed="${!st.kv}">Cả thành phố</button>${QUAN.map(q=>`<button type="button" data-kv="${q}" aria-pressed="${st.kv===q}">${q}</button>`).join("")}</div><div class="cs"><button type="button" data-bat="khuya" aria-pressed="${st.khuya}">Mở 24/24</button><button type="button" data-bat="nu" aria-pressed="${st.nu}">Có khu nữ</button></div><p id="loc-kq" class="nguon" role="status">${st.ds.length||GYMS.length} phòng</p>`],
 menu:()=>["Xem thêm",`<div class="mn"><button type="button" class="a" data-mo="danhsach">Tất cả phòng</button><button type="button" class="b" data-mo="ky">Trước khi ký</button><button type="button" data-mo="dong">Phòng đã đóng</button><button type="button" data-mo="dau1">Buổi đầu đi gym</button><button type="button" data-mo="bao">Báo giá anh chị đang trả</button><a href="bang.html">Bảng chi tiết theo số tháng</a><button type="button" data-mo="ve">Số liệu từ đâu</button></div>`],
 danhsach:()=>{const a=[...GYMS].sort((x,y)=>(x.plans[0]?.p??1e12)-(y.plans[0]?.p??1e12));return["Tất cả phòng",`<div class="dm">${a.map(g=>{const c=g.cn.map(x=>x[5]?.p1||g.plans[0]?.p);return`<button type="button" data-toi="${g.id}">${esc(g.ten)}<b>${g.plans.length?vnd(Math.min(...c)):"Chưa rõ"}</b></button>`}).join("")}</div>`]},
 ky:()=>["Trước khi ký",[["Tổng tháng đầu?","Hỏi trọn số tiền, kể cả phí gia nhập, làm thẻ, gửi xe."],["Nghỉ ngang thì hoàn sao?","Xin chỉ đúng dòng ghi công thức hoàn tiền trong hợp đồng."],["Phòng đóng thì sao?","Hỏi mình có được chọn hoàn tiền không, hay bị chuyển chỗ khác."],["Bảo lưu được không?","Mấy lần, mỗi lần bao nhiêu ngày, mất phí bao nhiêu."],["Có tự gia hạn không?","Có thì hỏi phải báo hủy trước mấy ngày."],["Luật nói gì?",'Gói từ 3 tháng phải có hợp đồng giấy và mình được giữ một bản (<a href="https://vcc.gov.vn/default.aspx?do=detail&id=ad4a020b-da3f-4a5e-a03a-de46a5d2747c&page=news">Ủy ban Cạnh tranh Quốc gia</a>). Dịch vụ dài hạn thì khách được dừng và chỉ trả phần đã dùng, trừ khi hai bên thỏa thuận khác (<a href="https://dantri.com.vn/kinh-doanh/phong-gym-dong-cua-khach-co-duoc-doi-lai-tien-goi-tap-20261019145752121.htm">Dân trí</a>). Cần hỏi thì gọi <a href="tel:18006838">1800 6838</a>.']].map(x=>`<details name="ky"><summary>${x[0]}</summary><p>${x[1]}</p></details>`).join("")],
 dong:()=>["Phòng đã đóng",DA_DONG.map(d=>`<details name="dg"><summary>${d[0]==="Citigym"?"Citigym, 3 chỗ":d[0]}</summary><p>${d[1]} <a href="${d[2]}" target="_blank" rel="noopener">Nguồn</a></p></details>`).join("")],
 dau1:()=>["Buổi đầu đi gym",[["Mang gì?","Giày sạch, khăn, nước, ổ khóa nhỏ, căn cước."],["Tới nơi nói gì?","“Em tập lần đầu, cho em đi xem một vòng trước.” Xem xong rồi mới nói chuyện tiền."],["Đi giờ nào?","Đúng giờ mình sẽ tập. Vắng lúc 10h sáng chưa chắc vắng lúc 19h."],["Bị mời “chỉ hôm nay”?","Xin hợp đồng về đọc, mai trả lời."]].map(x=>`<details name="bd"><summary>${x[0]}</summary><p>${x[1]}</p></details>`).join("")],
 ve:()=>["Số liệu từ đâu",li([`Giá, địa chỉ và giờ mở lấy từ trang của chính phòng tập, tra ngày ${NGAY_TRA}.`,"Em chưa đến từng nơi. Giá có thể đổi, nên gọi trước khi đi.","Đây là những phòng tìm được trang chính thức, chưa phải mọi phòng ở TP.HCM.","Trang không nhận tiền của phòng nào có tên ở đây.","Bánh tạ làm tròn đến 100.000đ. Quận ghi theo tên cũ."])],
 bao:g=>["Báo giá giúp",`<form id="fb"><label>Phòng nào<input id="b-ten" required maxlength="80" autocomplete="off" value="${esc(document.body.classList.contains("intro")?"":g?.ten||"")}"></label><label>Mấy tháng<input id="b-thang" inputmode="numeric" maxlength="3" autocomplete="off"></label><label>Đã trả bao nhiêu<input id="b-tien" inputmode="numeric" maxlength="14" autocomplete="off"></label><button class="b1">Chép nội dung</button><p id="b-kq" role="status">Trang không lưu gì. Chép xong thì dán vào bình luận bài viết đã dẫn anh chị tới đây.</p><textarea id="b-out" rows="4" readonly hidden aria-label="Nội dung để chép"></textarea></form>`]
};
const D=$("#d");
function mo(k){const[a,b]=TAM[k](st.ds[st.i]);$("#d-h").textContent=a;$("#d-nd").innerHTML=b;D.scrollTop=0;if(!D.open){D.showModal();san?.nghi(true)}}
document.addEventListener("click",e=>{
  if(e.target===D)return D.close();const b=e.target.closest("button");if(!b)return;const d=b.dataset;
  if(d.mo)mo(d.mo);else if(d.goi){st.goi=+d.goi;ve();$(`[data-goi="${d.goi}"]`)?.focus({preventScroll:true})}
  else if("kv"in d||d.bat){if(d.bat)st[d.bat]=!st[d.bat];else st.kv=d.kv;const cuon=D.scrollTop;loc(true);mo("loc");D.scrollTop=cuon;if(st.ds.length)ve();else $("#loc-kq").textContent="Chưa có phòng nào hợp. Bỏ bớt một điều kiện giúp em."}
  else if(d.toi){D.close();st.kv="";st.khuya=st.nu=false;loc();st.i=st.ds.findIndex(g=>g.id===d.toi);ve()}
  else if(b.id==="d-x")D.close();else if(b.id==="vao")vao();else if(b.id==="truoc")qua(-1);else if(b.id==="tiep")qua(1);
  else if(b.id==="so")st.ghim?mo("so"):ghim();else if(b.id==="g-bo"){boGhim();ve()}});
D.addEventListener("close",()=>{san?.nghi(false);if(!st.ds.length&&!document.body.classList.contains("intro")){st.kv="";st.khuya=st.nu=false;loc();ve()}});
document.addEventListener("submit",async e=>{e.preventDefault();const v=i=>$("#b-"+i).value.trim(),t=["Báo giá phòng gym: "+v("ten"),v("thang")&&`Gói: ${v("thang")} tháng`,v("tien")&&"Đã trả: "+v("tien")].filter(Boolean).join("\n");
  try{await navigator.clipboard.writeText(t);$("#b-kq").textContent="Đã chép. Giờ dán vào bình luận giúp em."}catch{const o=$("#b-out");o.hidden=false;o.value=t;o.focus();o.select();$("#b-kq").textContent="Nhấn giữ ô bên dưới để chép."}});
addEventListener("keydown",e=>{if(D.open||e.target.matches("input,textarea"))return;if(e.key==="ArrowRight")qua(1);if(e.key==="ArrowLeft")qua(-1)});
let vuot=null;addEventListener("pointerdown",e=>{vuot=D.open||e.target.closest("button,a,.goi")?null:[e.clientX,e.clientY]});
addEventListener("pointerup",e=>{if(!vuot)return;const x=e.clientX-vuot[0],y=e.clientY-vuot[1];vuot=null;if(Math.abs(x)>45&&Math.abs(x)>Math.abs(y)*1.3)qua(x<0?1:-1)});
addEventListener("pointercancel",()=>vuot=null);

$("#cau").innerHTML='Tập 8 tháng thì <a href="https://dantri.com.vn/kinh-doanh/phong-gym-dong-cua-khach-co-duoc-doi-lai-tien-goi-tap-20261019145752121.htm" target="_blank" rel="noopener">phòng tạm dừng</a>.';
$("#nhan").textContent="Đã đưa trước gần";
const id0=location.hash.slice(1);$("#tien").textContent="30.000.000đ";$("#tien").classList.add("dai");
await moSan();window.__san=san;
if(GYMS.some(g=>g.id===id0)){loc();st.i=st.ds.findIndex(g=>g.id===id0);ve()}else if(document.body.classList.contains("intro")){demTien(3e7);san?.don.dat(3e7)}else ve();
