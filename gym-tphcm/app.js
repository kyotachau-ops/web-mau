const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const vnd=n=>Math.round(n).toLocaleString("vi-VN")+"đ",thuong=s=>s.charAt(0).toLowerCase()+s.slice(1),so1=n=>n.toLocaleString("vi-VN",{maximumFractionDigits:1});
const em=matchMedia("(prefers-reduced-motion:reduce)"),rong=()=>innerWidth>=860||(innerWidth>innerHeight&&innerHeight<=560);
const km=(la,lo)=>[(lo-106.70)*111.32*Math.cos(10.79*Math.PI/180),-(la-10.79)*110.57];
const QUAN={"Quận 1":[10.7757,106.7004],"Quận 2":[10.795,106.745],"Quận 3":[10.784,106.685],"Quận 4":[10.759,106.704],"Quận 5":[10.755,106.667],"Quận 6":[10.747,106.636],"Quận 7":[10.735,106.722],"Quận 8":[10.738,106.668],"Quận 9":[10.835,106.80],"Quận 10":[10.773,106.668],"Quận 11":[10.763,106.650],"Quận 12":[10.863,106.645],"Bình Chánh":[10.712,106.655],"Bình Tân":[10.765,106.605],"Bình Thạnh":[10.805,106.710],"Gò Vấp":[10.838,106.670],"Nhà Bè":[10.695,106.72],"Phú Nhuận":[10.799,106.680],"Tân Bình":[10.803,106.652],"Tân Phú":[10.790,106.628],"Thủ Đức":[10.850,106.755]};
for(const k in QUAN)QUAN[k]=km(...QUAN[k]);
const TIEN=[350,500,750,1000,1500,2000,3000,5000].map(x=>x*1e3);
const GIO={sang:["Sáng sớm",'<path d="M3 18h18M6 18a6 6 0 0 1 12 0M12 4v4M5 9l2 2M19 9l-2 2"/>'],ngay:["Ban ngày",'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600L7 7M17 17l1.400 1.400M18.400 5.600L17 7M7 17l-1.400 1.400"/>'],chieu:["Sau giờ làm",'<path d="M3 18h18M7 18V9h5v9M12 18V5h5v13M9 12h1M14 9h1M14 13h1"/>'],khuya:["Nửa đêm",'<path d="M20 14.500A8 8 0 1 1 9.500 4a6.500 6.500 0 0 0 10.500 10.500z"/>']};
const CANH='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4l9 16H3zM12 10v4.500M12 17.300v.1"/></svg>';
const mau=p=>p==null?"#8fb3ff":p<=5e5?"#ffd23f":p<=1.5e6?"#ff7a2f":"#ff3d5a";
// Mỗi địa chỉ là một điểm. Chỗ chưa tới ngày mở thì chưa hiện.
const DIEM=GYMS.flatMap(g=>g.cn.map((c,i)=>({g,c,x:VI_TRI[g.id][i][0],z:VI_TRI[g.id][i][1],p:g.plans.length?(c[5]?.p1||g.plans[0].p):null}))).filter(d=>!d.c[5]?.mo||new Date(d.c[5].mo)<=new Date()).map((d,i)=>({...d,i,mau:mau(d.p)}));
const h=x=>{const g=Math.floor(x),p=Math.round((x-g)*60);return g+"h"+(p?String(p).padStart(2,"0"):"")};
const gio=c=>c[3]===undefined?"Giờ mở chưa ghi":c[3]===0&&c[4]===24?"Mở 24/24":`${h(c[3])} đến ${h(c[4])}`;
const st={q:"",o:null,tien:3,gio:"",nu:false,kq:[],i:0,xem:null};let buoc="mo",tp=null,hen=[];

/* Điều kiện và xếp hạng: gần nhà trước, rồi mới tới tiền (300.000đ mỗi tháng tính như xa thêm 1 km). */
const hopGio=(c,k)=>!k||(c[3]===undefined?k==="ngay"||k==="chieu":k==="khuya"?c[3]===0&&c[4]===24:k==="sang"?c[3]<=5.5:c[4]>=20);
const hop=(d,b=3)=>d.p!=null&&(b<2||d.p<=TIEN[st.tien])&&(b<3||(hopGio(d.c,st.gio)&&(!st.nu||d.c[5]?.w)));
const xa=d=>st.o?Math.hypot(d.x-st.o[0],d.z-st.o[1]):0;
function timKQ(){const m={};DIEM.filter(d=>hop(d)).forEach(d=>{const v=xa(d)+d.p/3e5+(d.g.camket?4:0);if(!m[d.g.id]||v<m[d.g.id].v)m[d.g.id]={v,d}});return Object.values(m).sort((a,b)=>a.v-b.v).slice(0,3).map(x=>x.d)}

/* ——— Màn hình ——— */
const B=$("#bang");
function canh(){const r=B.getBoundingClientRect();document.body.style.setProperty('--cao',innerHeight-r.top+90+'px');if(!tp)return;if(rong())tp.lech(Math.min(r.right,innerWidth*.5)/2,0);else tp.lech(0,-(innerHeight-Math.max(r.top,innerHeight*.35))/2+26)}
new ResizeObserver(canh).observe(B);addEventListener("resize",canh);
function hien(b,html){buoc=b;document.body.dataset.buoc=b;hen.forEach(clearTimeout);hen=[];$("#ke").innerHTML="";B.classList.remove("im");B.innerHTML=html;$("#lai").hidden=b==="mo";NH.lap();canh();B.querySelector("h1,h2")?.focus?.()}
const tienDo=n=>`<div class="tien"><button type="button" class="lui" data-toi="${n-1}">Quay lại</button>${[1,2,3].map(i=>`<i class="${i<=n?"x":""}"></i>`).join("")}<span>${n}/3</span></div>`;
const dem=b=>DIEM.filter(d=>hop(d,b)).length;

function mo(phat){
  hien("mo",`<h1 tabindex="-1">Chỗ tập nào hợp với anh chị?</h1><p class="phu">3 câu hỏi, khoảng 20 giây.</p><button type="button" class="cta goi" data-toi="1">Tìm chỗ cho tôi</button><button type="button" class="nhe" data-toi="bay">Tự bay xem thành phố</button>`);
  if(!tp)return;tp.gio("toi");tp.chon([]);tp.nha(null);tp.troi(1);
  if(!phat||em.matches){tp.den(1);tp.bat(()=>1,.6);tp.toi({x:.4,z:.6,d:rong()?16:20,az:.5,el:.4});return}
  tp.bat(()=>0);tp.den(1,.9);tp.toi({x:.2,z:1.4,d:9,az:.1,el:.2},0);tp.toi({x:.4,z:.6,d:rong()?16:20,az:.75,el:.4},9);
  const ke=t=>$("#ke").innerHTML=t?`<span>${t}</span>`:"";
  hen=[[500,()=>ke("Nhiều phòng gym lớn đã tắt đèn.")],[1900,()=>tp.den(.05,1.7)],[4300,()=>{ke(`Còn ${DIEM.length} chỗ để chọn.`);tp.bat(()=>1,1.7)}],[6600,()=>tp.den(1,2.2)],[8000,()=>ke("")]].map(([t,f])=>setTimeout(f,t))}
const cangSang=()=>{tp?.den(1,1);};

function b1(){
  hien("1",`${tienDo(1)}<h2 tabindex="-1">Anh chị ở gần đâu?</h2><div class="quan" role="group" aria-label="Chọn quận">${Object.keys(QUAN).map(q=>`<button type="button" data-q="${q}" aria-pressed="${st.q===q}">${q}</button>`).join("")}</div><button type="button" class="nhe" id="gan">Dùng vị trí của tôi</button><button type="button" class="cta" id="n1" data-toi="2"></button>`);
  cangSang();tp?.gio("toi");tp?.bat(()=>1,.5);tp?.chon([]);tp?.troi(0);tp?.nha(st.o);
  nut1();if(st.o)bayO();else tp?.toi({x:.2,z:rong()?.6:0,d:rong()?27:36,az:0,el:1.12},2)}
function nut1(){const n=$("#n1");if(!n)return;n.disabled=!st.o;n.classList.toggle("goi",!!st.o);n.textContent=st.o?"Tiếp: chọn tầm tiền":"Chọn một quận"}
function bayO(){tp?.nha(st.o);tp?.toi({x:st.o[0],z:st.o[1],d:9.5,az:.35,el:.62},2)}
function chonQ(q){st.q=q;st.gps=false;st.o=QUAN[q];document.querySelectorAll("[data-q]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.q===q));document.querySelector(`.quan [data-q="${q}"]`)?.scrollIntoView({behavior:em.matches?"auto":"smooth",inline:"center",block:"nearest"});nut1();bayO()}
function dinhVi(){const b=$("#gan");if(!navigator.geolocation){b.textContent="Máy không cho định vị. Chọn quận giúp em.";return}b.textContent="Đang tìm…";
  navigator.geolocation.getCurrentPosition(p=>{const o=km(p.coords.latitude,p.coords.longitude);if(Math.hypot(...o)>28){b.textContent="Anh chị đang ở ngoài TP.HCM. Chọn quận muốn tập nhé.";return}
    let g=null;for(const q in QUAN){const d=Math.hypot(QUAN[q][0]-o[0],QUAN[q][1]-o[1]);if(!g||d<g[0])g=[d,q]}chonQ(g[1]);st.o=o;st.gps=true;b.textContent="Đã thấy vị trí của anh chị";bayO()},()=>{b.textContent="Chưa lấy được vị trí. Chọn quận giúp em."},{timeout:9000,maximumAge:3e5})}

function b2(){
  hien("2",`${tienDo(2)}<h2 tabindex="-1">Mỗi tháng trả được bao nhiêu?</h2><p class="gia" id="gia"></p><input type="range" id="kt" min="0" max="${TIEN.length-1}" value="${st.tien}" aria-label="Số tiền mỗi tháng"><p class="phu" id="con" role="status"></p><button type="button" class="cta goi" data-toi="3">Tiếp: chọn giờ tập</button>`);
  tp?.gio("toi");tp?.troi(.8);tp?.nha(st.o);tp?.toi({x:st.o[0],z:st.o[1],d:14,el:.5,az:tp.may.az+.6},2.4);keo()}
function keo(){const t=TIEN[st.tien];$("#gia").innerHTML=t>=1e6?`${so1(t/1e6)}<small>triệu</small>`:`${t/1e3}<small>nghìn</small>`;$("#kt").setAttribute("aria-valuetext",vnd(t));$("#con").textContent=`Còn ${dem(2)} chỗ hợp.`;tp?.bat(d=>hop(d,2)?1:0,.25)}

function b3(){
  hien("3",`${tienDo(3)}<h2 tabindex="-1">Hay tập giờ nào?</h2><div class="gio" role="group" aria-label="Chọn giờ">${Object.entries(GIO).map(([k,[t,s]])=>`<button type="button" data-gio="${k}" aria-pressed="${st.gio===k}"><svg viewBox="0 0 24 24" aria-hidden="true">${s}</svg>${t}</button>`).join("")}</div><button type="button" class="cong" id="nu" aria-pressed="${st.nu}"><i></i>Cần khu riêng cho nữ</button><p class="phu" id="con" role="status"></p><button type="button" class="cta" id="n3" data-toi="kq"></button>`);
  tp?.troi(1);tp?.toi({x:st.o[0],z:st.o[1],d:11,el:.24,az:tp.may.az+.9},2.8);giay()}
function giay(){if(st.gio)tp?.gio(st.gio);tp?.bat(d=>hop(d)?1:0,.4);document.querySelectorAll("[data-gio]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.gio===st.gio));$("#nu").setAttribute("aria-pressed",st.nu);
  const n=$("#n3"),c=dem();n.disabled=!st.gio;n.classList.toggle("goi",!!st.gio);n.textContent=st.gio?"Bay tới chỗ hợp nhất":"Chọn một giờ ở trên";$("#con").textContent=c?`Còn ${c} chỗ hợp.`:"Chưa còn chỗ nào. Thử giờ khác hoặc tăng tiền."}

function ketQua(){
  st.kq=timKQ();st.i=0;history.replaceState(null,"","#"+[encodeURIComponent(st.q),st.tien,st.gio,+st.nu].join("/"));
  if(!st.kq.length){const len=st.tien<TIEN.length-1;hien("kq",`<h2 tabindex="-1">Chưa có chỗ nào hợp cả ba điều</h2><p class="phu">${st.nu?"Ít phòng có khu riêng cho nữ.":st.gio==="khuya"?"Ít phòng mở nửa đêm.":"Tầm tiền này hơi thấp."} Nới một điều là có.</p>${len?'<button type="button" class="cta goi" id="noi">Tăng tầm tiền một bậc</button>':""}<button type="button" class="nhe" data-toi="3">Đổi giờ tập</button>`);tp?.toi({d:18,el:.5},2);return}
  tp?.bat(d=>st.kq.includes(d)?1:hop(d)?.4:0,.3);tp?.nha(st.o);veKQ(true)}
function lyDo(d){const a=[],k=st.kq;a.push(`Cách ${st.gps?"anh chị":"giữa "+st.q} khoảng ${so1(Math.max(.1,xa(d)))} km`);if(d.c[3]===0&&d.c[4]===24)a.push("Mở 24/24");else if(d.c[3]===undefined)a.push("Giờ mở chưa ghi, nhớ gọi");else a.push(gio(d.c));
  if(k.length>1&&d.p===Math.min(...k.map(x=>x.p)))a.push("Rẻ nhất trong nhóm");if(d.g.mienphi)a.push(`Thử ${d.g.mienphi}`);if(st.nu)a.push("Có khu nữ");return a}
function bayToi(d,lan){tp?.phoQuanh(d.x,d.z);tp?.chon([d.i]);tp?.troi(1.6);tp?.toi({x:d.x,z:d.z,d:rong()?3:3.8,el:.4,az:(tp.may.az||0)+(lan?1.1:.7)},lan?3.4:2.6)}
const duong=d=>`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(d.g.ten+", "+d.c[1]+", "+d.c[2]+", TP.HCM")}`;
function the(d,top){return`<div class="hang1"><h2 tabindex="-1">${esc(d.g.ten)}</h2><p class="p">${d.p==null?"Chưa rõ giá":vnd(d.p)}<small>${d.p==null?"hỏi phòng":d.g.id==="cf"?"8 buổi":d.g.camket?`1 tháng, ký ${d.g.camket} tháng`:"1 tháng"}</small></p></div><p class="phu">${esc(d.c[1])}, ${esc(d.c[2])}</p>
 <div class="ly">${top?lyDo(d).map(x=>`<span>${esc(x)}</span>`).join(""):`<span>${gio(d.c)}</span>`}<button type="button" class="do" data-mo="biet">${CANH}Coi chừng</button></div>
 <a class="cta" href="${duong(d)}" target="_blank" rel="noopener">Chỉ đường tới đây</a><div class="hai"><button type="button" class="nhe" data-mo="lan">Đi lần đầu cần gì?</button>${top?'<button type="button" class="nhe" id="gui">Gửi cho bạn bè</button>':'<button type="button" class="nhe" data-toi="1">Tìm chỗ hợp hơn</button>'}</div>`}
function veKQ(lan){const d=st.kq[st.i];st.xem=d;hien("kq",the(d,true)+(st.kq.length>1?`<div class="top" role="group" aria-label="Ba chỗ hợp nhất">${st.kq.map((x,i)=>`<button type="button" data-kq="${i}" aria-pressed="${i===st.i}"><b>${i+1}. ${esc(x.g.ten)}</b>${vnd(x.p)}</button>`).join("")}</div>`:""));if(!lan)B.classList.add("im");bayToi(d,lan)}

function bayTuDo(){st.xem=null;hien("bay",`<h2 tabindex="-1">Chạm vào một cột sáng</h2><p class="phu">Kéo để bay, chụm hai ngón để tới gần.</p><button type="button" class="cta goi" data-toi="1">Tìm chỗ hợp cho tôi</button>`);cangSang();tp?.gio("toi");tp?.bat(()=>1,.5);tp?.chon([]);tp?.nha(null);tp?.troi(.6);tp?.toi({x:0,z:1.5,d:13,el:.55},2.4)}
function xemChiec(d){st.xem=d;hien("xem",the(d,false));tp?.bat(x=>x.i===d.i?1:.5);bayToi(d)}
const DI={0:()=>mo(),1:b1,2:b2,3:b3,kq:ketQua,bay:bayTuDo};

/* ——— Nhãn trên bản đồ ——— */
const NH={ds:[],lap(){const o=$("#nhan");o.innerHTML="";this.ds=[];this.nut=[];if(!tp)return;
  if(buoc==="1"){for(const q in QUAN)this.ds.push({q,p:QUAN[q],u:DIEM.filter(d=>d.c[2]===q).length});this.ds.sort((a,b)=>b.u-a.u);o.innerHTML=this.ds.map(d=>`<button type="button" class="qn" tabindex="-1" data-q="${d.q}" aria-pressed="${st.q===d.q}">${d.q}</button>`).join("")+(st.o?"":'<span class="ngon"></span>')}
  else if(buoc==="kq"&&st.kq.length>1){this.ds=st.kq.map((d,i)=>({p:[d.x,d.z],y:1,i}));o.innerHTML=this.ds.map(d=>`<button type="button" class="so${d.i===st.i?" nhat":""}" data-kq="${d.i}" aria-label="Chỗ thứ ${d.i+1}"><b>${d.i+1}</b></button>`).join("")}
  this.nut=[...o.children]},
 ve(){if(!this.ds.length)return;const day=rong()?innerHeight:B.getBoundingClientRect().top,trai=rong()?B.getBoundingClientRect().right:0,o=[];
  this.ds.forEach((d,k)=>{const n=this.nut[k],a=tp.chieu(d.p[0],d.p[1],d.y?tp.may.d*.17:0);n.w??=n.offsetWidth;n.c??=n.offsetHeight;const chon=d.q&&d.q===st.q;let ok=a&&a[1]>60&&a[1]<day-14&&a[0]>trai+8&&a[0]<innerWidth-8;
   if(ok&&d.q&&!chon)ok=!o.some(b=>Math.abs(b[0]-a[0])<(b[2]+n.w)/2-14&&Math.abs(b[1]-a[1])<22);if(ok)o.push([a[0],a[1],n.w]);n.style.visibility=ok?"":"hidden";if(a)n.style.transform=`translate(${a[0]-n.w/2}px,${a[1]-n.c/2}px)`});
  const g=$("#nhan .ngon");if(g){if(st.o)g.remove();else{const a=tp.chieu(...QUAN["Quận 3"]);if(a)g.style.transform=`translate(${a[0]-26}px,${a[1]+4}px)`}}}};

/* ——— Tấm chữ, chỉ hiện khi bấm ——— */
const nguon=g=>`<p class="nguon">Nguồn: <a href="${g.web}" target="_blank" rel="noopener">trang của phòng</a>${g.chinhsach?`, <a href="${g.chinhsach}" target="_blank" rel="noopener">chính sách hoàn phí</a>`:""}${g.tin?`, <a href="${g.tin}" target="_blank" rel="noopener">tin Tuổi Trẻ</a>`:""}. Tra ngày ${NGAY_TRA}.</p>`;
const li=a=>`<ul class="ds">${a.map(x=>`<li>${x}</li>`).join("")}</ul>`,gap=(a,n)=>a.map(x=>`<details name="${n}"><summary>${x[0]}</summary><div class="gn">${x[1]}</div></details>`).join("");
const luuY=g=>[g.cong&&`Chưa gồm ${g.cong}.`,g.khoang,g.camket&&`Trả từng tháng nhưng phải ký hợp đồng ${g.camket} tháng.`,!g.plans.length&&g.tu].filter(Boolean);
const TAM={
 biet:d=>["Coi chừng",li([...luuY(d.g),...d.g.biet].map(esc))+nguon(d.g)],
 lan:d=>{const g=d.g;return["Đi lần đầu cần gì?",gap([["Gửi xe",`<p>${esc(g.xe||"Trang không ghi. Nhớ hỏi trước.")}</p>`],["Tập thử",`<p>${esc(g.thu||"Trang không ghi. Nhớ hỏi trước.")}</p>`],["Các gói",`<p>${g.plans.length?g.plans.map(p=>`${p.m===1&&g.id==="cf"?"8 buổi":p.m+" tháng"}: <b>${vnd(p.m===1?d.p:p.p)}</b>${p.n?` (${esc(p.n)})`:""}`).join("<br>"):esc(g.tu||"Phòng chưa ghi giá.")}</p>${luuY(g).length?`<p>${luuY(g).map(esc).join(" ")}</p>`:""}`],["Có gì",`<p>${g.co.map(esc).join(". ")}.</p>`],["Hợp ai",`<p>Hợp: ${esc(thuong(g.hop))}.</p><p>Không hợp: ${esc(thuong(g.khonghop))}.</p>`],["Mang gì, nói gì?","<p>Giày sạch, khăn, nước, ổ khóa nhỏ, căn cước.</p><p>Tới quầy nói: “Em tập lần đầu, cho em đi xem một vòng trước.”</p>"]],"lan")+`<div class="mn" style="margin-top:14px"><button type="button" class="b" data-mo="ky">5 câu hỏi trước khi ký</button><button type="button" data-mo="bao">Báo giá anh chị đang trả</button></div>`+nguon(g)]},
 menu:()=>["Mục lục",`<div class="mn"><button type="button" class="a" data-toi="1">Tìm chỗ cho tôi</button><button type="button" data-toi="bay">Tự bay xem thành phố</button><button type="button" data-mo="danhsach">Tất cả phòng</button><button type="button" class="b" data-mo="ky">Trước khi ký</button><button type="button" data-mo="dong">Phòng đã đóng</button><button type="button" data-mo="bao">Báo giá anh chị đang trả</button><a href="bang.html">Bảng giá theo số tháng</a><button type="button" data-mo="ve">Số liệu từ đâu</button></div>`],
 danhsach:()=>["Tất cả phòng",`<div class="dm">${GYMS.map(g=>[g,DIEM.filter(d=>d.g===g).sort((a,b)=>a.p-b.p)[0]]).sort((a,b)=>(a[1].p??1e12)-(b[1].p??1e12)).map(([g,d])=>`<button type="button" data-xem="${d.i}">${esc(g.ten)}<b>${d.p==null?"Chưa rõ":vnd(d.p)}</b></button>`).join("")}</div>`],
 ky:()=>["Trước khi ký",gap([["Tổng tháng đầu?","<p>Hỏi trọn số tiền, kể cả phí gia nhập, làm thẻ, gửi xe.</p>"],["Nghỉ ngang thì hoàn sao?","<p>Xin chỉ đúng dòng ghi công thức hoàn tiền trong hợp đồng.</p>"],["Phòng đóng thì sao?","<p>Hỏi mình có được chọn hoàn tiền không, hay bị chuyển chỗ khác.</p>"],["Bảo lưu được không?","<p>Mấy lần, mỗi lần bao nhiêu ngày, mất phí bao nhiêu.</p>"],["Có tự gia hạn không?","<p>Có thì hỏi phải báo hủy trước mấy ngày.</p>"],["Luật nói gì?",'<p>Gói từ 3 tháng phải có hợp đồng giấy và mình được giữ một bản (<a href="https://vcc.gov.vn/default.aspx?do=detail&id=ad4a020b-da3f-4a5e-a03a-de46a5d2747c&page=news">Ủy ban Cạnh tranh Quốc gia</a>).</p><p>Dịch vụ dài hạn thì khách được dừng và chỉ trả phần đã dùng, trừ khi hai bên thỏa thuận khác (<a href="https://dantri.com.vn/kinh-doanh/phong-gym-dong-cua-khach-co-duoc-doi-lai-tien-goi-tap-20261019145752121.htm">Dân trí</a>).</p><p>Cần hỏi thì gọi <a href="tel:18006838">1800 6838</a>.</p>']],"ky")],
 dong:()=>["Phòng đã đóng",gap(DA_DONG.map(d=>[d[0]==="Citigym"?"Citigym, 3 chỗ":d[0],`<p>${d[1]} <a href="${d[2]}" target="_blank" rel="noopener">Nguồn</a></p>`]),"dg")],
 ve:()=>["Số liệu từ đâu",li([`Giá, địa chỉ, giờ mở lấy từ trang của chính phòng tập, tra ngày ${NGAY_TRA}. Giá có thể đổi, nên gọi trước khi đi.`,"Chỉ có phòng tìm được trang chính thức, chưa phải mọi phòng ở TP.HCM. Phòng chưa ghi giá thì không vào kết quả.","Xếp hạng: gần trước, rồi tới tiền. Đắt hơn 300.000đ mỗi tháng tính như xa thêm 1 km. Không phòng nào trả tiền để lên trên.","Cột sáng nằm gần đúng trên con đường của phòng. Khoảng cách tính theo đường chim bay. Bấm Chỉ đường để tới đúng số nhà.",'Đường, sông và nhà cao tầng lấy từ <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a>, giấy phép ODbL. Nhà thấp là minh họa. Quận ghi theo tên cũ.',"Vị trí của anh chị chỉ dùng ngay trên máy, không gửi đi đâu."])],
 bao:d=>["Báo giá giúp",`<form id="fb"><label>Phòng nào<input id="b-ten" required maxlength="80" autocomplete="off" value="${esc(d?.g.ten||"")}"></label><label>Mấy tháng<input id="b-thang" inputmode="numeric" maxlength="3" autocomplete="off"></label><label>Đã trả bao nhiêu<input id="b-tien" inputmode="numeric" maxlength="14" autocomplete="off"></label><button class="b1">Chép nội dung</button><p id="b-kq" role="status">Trang không lưu gì. Chép xong thì dán vào bình luận bài viết đã dẫn anh chị tới đây.</p><textarea id="b-out" rows="4" readonly hidden aria-label="Nội dung để chép"></textarea></form>`]
};
const D=$("#d");function moTam(k){const[a,b]=TAM[k](st.xem);$("#d-h").textContent=a;$("#d-nd").innerHTML=b;D.scrollTop=0;if(!D.open){D.showModal();tp?.nghi(true)}}
D.addEventListener("close",()=>tp?.nghi(false));

async function gui(){const d=st.kq[st.i],u=location.href,t=`Chỗ tập hợp với mình ở ${st.q}: ${d.g.ten}, ${d.c[1]}, ${vnd(d.p)} một tháng.`;try{if(navigator.share){await navigator.share({title:"Đi Lần Đầu",text:t,url:u});return}await navigator.clipboard.writeText(t+" "+u);$("#gui").textContent="Đã chép link"}catch(e){if(e.name!=="AbortError")$("#gui").textContent="Chép link trên thanh địa chỉ"}}
document.addEventListener("click",e=>{
  if(e.target===D)return D.close();const b=e.target.closest("button");if(!b)return;const d=b.dataset;
  if(d.mo)return moTam(d.mo);if(b.id==="d-x")return D.close();
  if(D.open&&(d.toi||d.xem))D.close();
  if(d.toi==="0")history.replaceState(null,"",location.pathname);
  if(d.toi)DI[d.toi]();else if(d.q)chonQ(d.q);else if(d.gio){st.gio=d.gio;giay()}else if(b.id==="nu"){st.nu=!st.nu;giay()}
  else if(d.kq){st.i=+d.kq;veKQ()}else if(d.xem)xemChiec(DIEM[+d.xem]);else if(b.id==="gan")dinhVi();else if(b.id==="gui")gui();
  else if(b.id==="noi"){st.tien++;ketQua()}else if(b.id==="lai"){Object.assign(st,{q:"",o:null,tien:3,gio:"",nu:false,gps:false,kq:[]});history.replaceState(null,"",location.pathname);b1()}});
document.addEventListener("input",e=>{if(e.target.id==="kt"){st.tien=+e.target.value;keo()}});
document.addEventListener("submit",async e=>{e.preventDefault();const v=i=>$("#b-"+i).value.trim(),t=["Báo giá phòng gym: "+v("ten"),v("thang")&&`Gói: ${v("thang")} tháng`,v("tien")&&"Đã trả: "+v("tien")].filter(Boolean).join("\n");
  try{await navigator.clipboard.writeText(t);$("#b-kq").textContent="Đã chép. Giờ dán vào bình luận giúp em."}catch{const o=$("#b-out");o.hidden=false;o.value=t;o.focus();o.select();$("#b-kq").textContent="Nhấn giữ ô bên dưới để chép."}});

// Link chia sẻ mở thẳng kết quả
const hs=location.hash.slice(1).split("/");let q0="";try{q0=decodeURIComponent(hs[0])}catch{}
const san=QUAN[q0]&&TIEN[+hs[1]]&&GIO[hs[2]];
if(san)Object.assign(st,{q:q0,o:QUAN[q0],tien:+hs[1],gio:hs[2],nu:hs[3]==="1"});else mo(false);
try{const M=await import("./tp.js");tp=await M.taoThanhPho($("#c"),DIEM);tp.moiKhung(()=>NH.ve());tp.khiCham(i=>{if(buoc==="bay"||buoc==="xem"||buoc==="mo")xemChiec(DIEM[i])})}catch(e){console.warn("Không mở được bản đồ 3D",e);$("#c").hidden=true}
window.__tp=tp;canh();if(tp&&buoc!=="mo")NH.lap();
if(san){tp?.den(1,.8);tp?.gio(st.gio);tp?.toi({x:st.o[0],z:st.o[1],d:16,az:0,el:.5},0);ketQua()}else if(buoc==="mo")mo(true);else DI[buoc]?.();
