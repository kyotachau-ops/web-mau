(function(){
"use strict";
const $=s=>document.querySelector(s), esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const vnd=n=>Math.round(n).toLocaleString("vi-VN")+"đ";
// Đĩa tạ: mỗi màu một mệnh giá, làm tròn đến 100.000đ
const DIA=[[5e6,"#d1232f",96,16,"5 triệu"],[2e6,"#1450b8",86,14,"2 triệu"],[1e6,"#ffffff",72,12,"1 triệu"],[5e5,"#1c8a4e",56,11,"500.000đ"],[1e5,"#14222e",36,8,"100.000đ"]];
function don(tien,lab,gon){
  let con=Math.round(tien/1e5)*1e5||1e5,x=34,s="";const cao=gon?DIA.find(d=>con>=d[0])[2]+6:100;
  DIA.forEach(([v,mau,h,w])=>{while(con>=v){s+=`<rect x="${x}" y="${50-h/2}" width="${w}" height="${h}" rx="3" fill="${mau}" stroke="#14222e" stroke-width="1.5"/>`;x+=w+2;con-=v}});
  return `<svg viewBox="0 ${50-cao/2} 260 ${cao}" role="img" aria-label="${esc(lab)}"><rect x="0" y="46" width="30" height="8" fill="#748089"/><rect x="26" y="38" width="7" height="24" rx="2" fill="#4b5b67"/><rect x="33" y="44" width="212" height="12" rx="3" fill="#a9b4ba"/>${s}</svg>`;
}
$("#bar-a").innerHTML=don(3e7,"Đòn tạ nặng: gần 30 triệu đồng");
$("#bar-b").innerHTML=don(3.2e5,"Đòn tạ nhẹ: 320.000 đồng");
$("#legend").innerHTML=DIA.map(d=>`<span><i style="background:${d[1]}"></i>${d[4]}</span>`).join("");

const QUAN=["Quận 1","Quận 2","Quận 3","Quận 4","Quận 5","Quận 6","Quận 7","Quận 8","Quận 9","Quận 10","Quận 11","Quận 12","Bình Chánh","Bình Tân","Bình Thạnh","Gò Vấp","Nhà Bè","Phú Nhuận","Tân Bình","Tân Phú","Thủ Đức"];
const dem={};GYMS.forEach(g=>g.cn.forEach(c=>dem[c[2]]=(dem[c[2]]||0)+1));
$("#kv").innerHTML='<option value="">Cả thành phố</option>'+QUAN.filter(q=>dem[q]).map(q=>`<option value="${q}">${q} (${dem[q]} chỗ)</option>`).join("");

const st={kv:"",n:3,gio:"",xep:"truoc",nu:false,chon:[],mo:new Set()};
const p0=new URLSearchParams(location.hash.slice(1));
if(QUAN.includes(p0.get("kv")))st.kv=p0.get("kv");
if(["1","3","6","12"].includes(p0.get("n")))st.n=+p0.get("n");
$("#kv").value=st.kv;document.querySelector(`[name=n][value="${st.n}"]`).checked=true;

function chiNhanh(g){return g.cn.filter(c=>(!st.kv||c[2]===st.kv)&&(!st.nu||(c[5]&&c[5].w))&&(!st.gio||(c[3]!==undefined&&(c[4]===24&&c[3]===0||(+st.gio>=c[3]&&+st.gio<c[4])))))}
// Trả từng tháng, và gói trả gộp rẻ nhất đủ n tháng
function tinh(g,cn,n){
  if(!g.plans.length)return null;
  const rieng=cn.map(c=>c[5]&&c[5].p1||0), mot=g.plans.find(p=>p.m===1), giaMot=Math.min(...rieng.map(r=>r||mot.p)), khac=rieng.some(r=>(r||mot.p)!==giaMot);
  const thangTra=Math.max(n,g.camket||0);
  const le={truoc:giaMot,tong:giaMot*thangTra,khac};
  let goi=null;
  g.plans.filter(p=>p.m>1).forEach(p=>{const k=Math.ceil(n/p.m),t=k*p.p;if(!goi||t<goi.tong||(t===goi.tong&&p.p<goi.truoc))goi={truoc:p.p,tong:t,m:p.m,k,n:p.n}});
  if(goi&&(goi.tong>le.tong||(goi.tong===le.tong&&goi.k*goi.m<=n)))goi=null;
  return {le,goi};
}
const gioChu=c=>c[3]===undefined?"giờ mở chưa ghi":c[3]===0&&c[4]===24?"mở 24/24":`${h(c[3])} đến ${h(c[4])}`;
const h=x=>{const g=Math.floor(x),p=Math.round((x-g)*60);return g+"h"+(p?String(p).padStart(2,"0"):"")};
const map=c=>"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(c[1]+", "+c[2]+", TP.HCM");

function chiTiet(g,cn){
  return `<div class="ct" id="ct-${g.id}" ${st.mo.has(g.id)?"":"hidden"}>
  <div><h4>Biết trước khi đến</h4><ul>${g.biet.map(b=>`<li>${esc(b)}</li>`).join("")}</ul></div>
  <div><h4>Có gì</h4><ul>${g.co.map(b=>`<li>${esc(b)}</li>`).join("")}<li>Gửi xe: ${esc(g.xe||"trang không ghi, nhớ hỏi")}</li><li>Thử trước: ${esc(g.thu||"trang không ghi, nhớ hỏi")}</li></ul></div>
  <div><h4>Hợp với</h4><p>${esc(g.hop)}.</p><h4 style="margin-top:14px">Không hợp với</h4><p>${esc(g.khonghop)}.</p></div>
  <div><h4>${st.kv?esc(st.kv)+": ":""}${cn.length} địa chỉ</h4><ul class="dc">${cn.map(c=>`<li><a href="${map(c)}" target="_blank" rel="noopener">${esc(c[1])}</a>, ${st.kv?"":esc(c[2])+", "}${gioChu(c)}${c[5]&&c[5].p1?`, 1 tháng ${vnd(c[5].p1)}`:""}${c[5]&&c[5].w?", có khu nữ":""}${c[5]&&c[5].n?`, <b>${esc(c[5].n)}</b>`:""}</li>`).join("")}</ul></div>
  <div style="grid-column:1/-1">Nguồn: <a href="${g.web}" target="_blank" rel="noopener">trang giá của ${esc(g.ten)}</a>${g.chinhsach?`, <a href="${g.chinhsach}" target="_blank" rel="noopener">chính sách hoàn phí</a>`:""}${g.tin?`, <a href="${g.tin}" target="_blank" rel="noopener">tin Tuổi Trẻ</a>`:""}. Tra ngày ${NGAY_TRA}.</div></div>`;
}
const noiO=cn=>{const q=[...new Set(cn.map(c=>c[2]))];return cn.length===1?`${cn[0][1]}, ${cn[0][2]}`:st.kv?`${cn.length} chỗ ở ${st.kv}: ${cn.slice(0,3).map(c=>c[1].split(",")[0]).join("; ")}${cn.length>3?"…":""}`:`${cn.length} chỗ: ${q.slice(0,4).join(", ")}${q.length>4?` và ${q.length-4} quận khác`:""}`};
const nut=(g,ss)=>`<div class="nut">${ss?`<button type="button" class="b2" data-chon="${g.id}" aria-pressed="${st.chon.includes(g.id)}">${st.chon.includes(g.id)?"Đã chọn":"Chọn để so"}</button>`:""}<button type="button" class="b2" data-mo="${g.id}" aria-expanded="${st.mo.has(g.id)}" aria-controls="ct-${g.id}">${st.mo.has(g.id)?"Thu gọn":"Đi lần đầu cần biết gì"}</button><button type="button" class="b2" data-bao="${esc(g.ten)}">Báo giá tôi đang trả</button></div>`;

function ve(){
  const n=st.n, co=[], chua=[];
  GYMS.forEach(g=>{const cn=chiNhanh(g);if(!cn.length)return;const t=tinh(g,cn,n);(t?co:chua).push({g,cn,t})});
  const tongRe=x=>Math.min(x.t.le.tong,x.t.goi?x.t.goi.tong:Infinity);
  co.sort((a,b)=>st.xep==="tong"?tongRe(a)-tongRe(b):a.t.le.truoc-b.t.le.truoc||tongRe(a)-tongRe(b));
  const nhe=co[0];
  $("#dem").innerHTML=co.length?`${st.kv||"Cả thành phố"} có <b>${co.length} thương hiệu</b> công khai giá${st.gio||st.nu?" hợp điều kiện anh chị chọn":""}. ${st.xep==="tong"?`Đủ ${n} tháng, tổng thấp nhất là <b>${esc(nhe.g.ten)}, ${vnd(tongRe(nhe))}</b>`:`Đưa trước ít nhất là <b>${esc(nhe.g.ten)}, ${vnd(nhe.t.le.truoc)}</b>`}.`:"";
  $("#ds").innerHTML=co.map(({g,cn,t})=>`<li class="g"><div><h3>${esc(g.ten)}</h3><p class="o">${esc(noiO(cn))}</p></div>
   <div class="giua"><p class="tien"><small>Hôm nay đưa${t.le.khac?", thấp nhất":""}</small>${vnd(t.le.truoc)}</p><div class="don">${don(t.le.truoc,"Đòn tạ: "+vnd(t.le.truoc),true)}</div></div>
   <div class="kt">${g.camket?`<p>Trả từng tháng nhưng phải ký ${g.camket} tháng: <b>${vnd(t.le.tong)}</b></p>`:`<p>Trả từng tháng, đủ ${n} tháng: <b>${vnd(t.le.tong)}</b></p>`}${t.goi?`<p>Trả gộp: <b>${vnd(t.goi.tong)}</b>, ${t.goi.tong===t.le.tong?`cùng tiền nhưng được ${t.goi.k*t.goi.m} tháng`:`rẻ hơn ${vnd(t.le.tong-t.goi.tong)}`}. Đổi lại phải đưa trước ${vnd(t.goi.truoc)}${t.goi.k>1?` mỗi ${t.goi.m} tháng`:` cho ${t.goi.m} tháng`}${t.goi.n?` (${esc(t.goi.n)})`:""}.</p>`:""}</div>
   ${g.cong?`<p class="luuy">Chưa gồm ${esc(g.cong)}.</p>`:""}${g.khoang?`<p class="luuy">${esc(g.khoang)}</p>`:""}${nut(g,true)}${chiTiet(g,cn)}</li>`).join("")||`<li class="trong"><p>Chưa có phòng nào công khai giá mà hợp hết các điều kiện này.</p><button type="button" class="b1" id="xoa">Bỏ hết điều kiện</button></li>`;
  $("#chua").innerHTML=chua.length?`<div class="chua"><h2>Chưa có giá đầy đủ</h2></div><p>Trang của phòng không ghi giá, hoặc ghi chưa rõ. Anh chị đang tập ở đây thì báo giúp để người sau đỡ phải hỏi.</p>${chua.map(({g,cn})=>`<div class="g"><div><h3>${esc(g.ten)}</h3><p class="o">${esc(noiO(cn))}</p></div><p class="tu giua">${esc(g.tu||"Chưa có giá")}</p>${nut(g,false)}${chiTiet(g,cn)}</div>`).join("")}`:"";
  st.chon=st.chon.filter(id=>co.some(x=>x.g.id===id));khay();
  const q=new URLSearchParams();if(st.kv)q.set("kv",st.kv);if(n!==3)q.set("n",n);history.replaceState(null,"",q.toString()?"#"+q:location.pathname+location.search);
}
function khay(){const k=st.chon.length;$("#tray").hidden=!k;document.body.classList.toggle("co-tray",!!k);
  $("#tray-t").textContent=k===1?"Chọn thêm 1 hoặc 2 phòng":`Đã chọn ${k} phòng`;$("#so").disabled=k<2}

function soSanh(){
  const n=st.n, xs=st.chon.map(id=>{const g=GYMS.find(x=>x.id===id),cn=chiNhanh(g);return{g,cn,t:tinh(g,cn,n)}});
  const re=x=>Math.min(x.t.le.tong,x.t.goi?x.t.goi.tong:Infinity);
  const nhe=[...xs].sort((a,b)=>(a.g.camket?1:0)-(b.g.camket?1:0)||a.t.le.truoc-b.t.le.truoc)[0], reN=[...xs].sort((a,b)=>re(a)-re(b))[0];
  const nhi=[...xs].filter(x=>x!==nhe).sort((a,b)=>a.t.le.truoc-b.t.le.truoc)[0];
  const thu=xs.filter(x=>x.g.mienphi&&x.t.le.truoc-nhe.t.le.truoc<=1e5)[0];
  let kl=thu&&thu!==nhe?`<div class="kl"><b class="big">Thử ${esc(thu.g.ten)} trước</b><p>Vì có ${thu.g.mienphi} cho khách lần đầu, chưa phải đưa đồng nào. Tháng đầu hai nơi chỉ chênh ${vnd(thu.t.le.truoc-nhe.t.le.truoc)}, nên chọn chỗ tiện đường quan trọng hơn. Thử không thích thì qua ${esc(nhe.g.ten)}, ${vnd(nhe.t.le.truoc)} một tháng.</p>`:`<div class="kl"><b class="big">Bắt đầu ở ${esc(nhe.g.ten)}</b><p>Vì tháng đầu chỉ đưa ${vnd(nhe.t.le.truoc)}, ít hơn ${esc(nhi.g.ten)} ${vnd(nhi.t.le.truoc-nhe.t.le.truoc)}. Tập thử một tháng, thấy không hợp thì bỏ cũng nhẹ.</p>`;
  if(reN!==nhe)kl+=`<p>Đã chắc tập đủ ${n} tháng thì ${esc(reN.g.ten)} rẻ hơn: ${vnd(re(reN))}, so với ${vnd(re(nhe))}.</p>`;
  kl+=xs.filter(x=>x!==(thu||nhe)).map(x=>`<p>Chọn ${esc(x.g.ten)} nếu anh chị là: ${esc(x.g.hop.charAt(0).toLowerCase()+x.g.hop.slice(1))}.</p>`).join("")+"</div>";
  const hang=(ten,f)=>`<tr><th scope="row">${ten}</th>${xs.map(x=>`<td>${f(x)}</td>`).join("")}</tr>`;
  $("#so-nd").innerHTML=kl+`<div class="cuon" tabindex="0" role="region" aria-label="Bảng so sánh"><table class="ss" style="--c:${xs.length}"><thead><tr><td></td>${xs.map(x=>`<th scope="col">${esc(x.g.ten)}</th>`).join("")}</tr></thead><tbody>`+
   hang("Hôm nay đưa",x=>`<b>${vnd(x.t.le.truoc)}</b>`)+hang(`Rẻ nhất cho ${n} tháng`,x=>`<b>${vnd(re(x))}</b>${x.g.camket?`, phải ký ${x.g.camket} tháng`:x.t.goi?`, đưa trước ${vnd(x.t.goi.truoc)}`:", trả từng tháng"}`)+
   hang("Phí chưa tính",x=>esc(x.g.cong||"Trang không nhắc phí khác"))+hang("Gửi xe",x=>esc(x.g.xe||"Chưa ghi, nhớ hỏi"))+hang("Thử trước",x=>esc(x.g.thu||"Chưa ghi, nhớ hỏi"))+
   hang("Giờ mở",x=>{const s=[...new Set(x.cn.map(gioChu))];return esc(s.slice(0,3).join("; "))+(s.length>3?"…":"")})+hang("Địa chỉ",x=>esc(noiO(x.cn)))+hang("Cần biết",x=>esc(x.g.biet[0]))+hang("Không hợp với",x=>esc(x.g.khonghop))+"</tbody></table></div>";
  $("#d-so").showModal();
}
$("#f").addEventListener("submit",e=>e.preventDefault());
$("#f").addEventListener("change",()=>{st.kv=$("#kv").value;st.n=+document.querySelector("[name=n]:checked").value;st.gio=$("#gio").value;st.xep=$("#xep").value;st.nu=$("#nu").checked;ve()});
document.addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;const d=b.dataset;
  if(d.mo){st.mo.has(d.mo)?st.mo.delete(d.mo):st.mo.add(d.mo);const m=st.mo.has(d.mo);$("#ct-"+d.mo).hidden=!m;b.setAttribute("aria-expanded",m);b.textContent=m?"Thu gọn":"Đi lần đầu cần biết gì"}
  else if(d.chon){const i=st.chon.indexOf(d.chon);if(i>=0)st.chon.splice(i,1);else{if(st.chon.length===3){$("#tray-t").textContent="So tối đa 3 phòng. Bỏ bớt một phòng rồi chọn lại.";return}st.chon.push(d.chon)}const c=st.chon.includes(d.chon);b.setAttribute("aria-pressed",c);b.textContent=c?"Đã chọn":"Chọn để so";khay()}
  else if("bao" in d){$("#fb").reset();$("#b-kq").textContent="";$("#b-out").hidden=true;$("#b-ten").value=d.bao;$("#d-bao").showModal()}
  else if("dong" in d)b.closest("dialog").close();
  else if(b.id==="so")soSanh();
  else if(b.id==="bo"){st.chon=[];ve()}
  else if(b.id==="xoa"){$("#f").reset();$("#kv").value="";$("#f").dispatchEvent(new Event("change"))}
});
document.querySelectorAll("dialog").forEach(d=>d.addEventListener("click",e=>{if(e.target===d)d.close()}));
$("#fb").addEventListener("submit",async e=>{e.preventDefault();
  const v=i=>$("#b-"+i).value.trim(),t=["Báo giá phòng gym: "+v("ten"),v("thang")&&"Gói: "+v("thang")+" tháng",v("tien")&&"Đã trả: "+v("tien"),v("khi")&&"Mua: "+v("khi"),v("ghi")&&"Nên biết: "+v("ghi")].filter(Boolean).join("\n");
  const o=$("#b-out");o.value=t;o.hidden=false;
  try{await navigator.clipboard.writeText(t);$("#b-kq").textContent="Đã chép. Giờ dán vào bình luận bài viết giúp em."}
  catch(_){o.focus();o.select();$("#b-kq").textContent="Máy chưa cho tự chép. Nhấn giữ ô bên dưới để chép."}
});
$("#dadong").innerHTML=DA_DONG.map(d=>`<li><b>${d[0]}.</b> ${d[1]} <a href="${d[2]}" target="_blank" rel="noopener">Nguồn</a></li>`).join("");
ve();
})();
