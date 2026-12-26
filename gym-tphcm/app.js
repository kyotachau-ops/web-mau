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
const st={q:"",o:null,tien:3,gio:"",nu:false,kq:[],i:0,xem:null,ss:null,th:12,tra:0,trath:12};
// Tổng tiền để tập đủ n tháng: trả lẻ từng tháng hoặc mua gói, lấy cách rẻ nhất
function tinh(d,n){const g=d.g;if(d.p==null)return null;const th=Math.max(n,g.camket||0);let k={tong:d.p*th,truoc:d.p,cach:g.camket?`trả từng tháng, ký ${g.camket} tháng`:"trả từng tháng",m:1};g.plans.filter(p=>p.m>1).forEach(p=>{const l=Math.ceil(n/p.m),t=l*p.p;if(t<k.tong)k={tong:t,truoc:p.p,cach:`${l>1?l+" lần ":""}gói ${p.m} tháng`,m:p.m}});return k}
const LUU={ds:(()=>{try{return JSON.parse(localStorage.dilandau||"[]")}catch{return[]}})(),khoa:d=>d.g.id+"|"+d.c[0],co(d){return this.ds.includes(this.khoa(d))},doi(d){const k=this.khoa(d);this.ds=this.co(d)?this.ds.filter(x=>x!==k):[...this.ds,k];try{localStorage.dilandau=JSON.stringify(this.ds)}catch{}veTab()},diem(){return DIEM.filter(d=>this.co(d))}};
let buoc="mo",tp=null,hen=[];

/* Điều kiện và xếp hạng: gần nhà trước, rồi mới tới tiền (300.000đ mỗi tháng tính như xa thêm 1 km). */
const hopGio=(c,k)=>!k||(c[3]===undefined?k==="ngay"||k==="chieu":k==="khuya"?c[3]===0&&c[4]===24:k==="sang"?c[3]<=5.5:c[4]>=20);
const hop=(d,b=3)=>d.p!=null&&(b<2||d.p<=TIEN[st.tien])&&(b<3||(hopGio(d.c,st.gio)&&(!st.nu||d.c[5]?.w)));
const xa=d=>st.o?Math.hypot(d.x-st.o[0],d.z-st.o[1]):0;
function timKQ(){const m={};DIEM.filter(d=>hop(d)).forEach(d=>{const v=xa(d)+d.p/3e5+(d.g.camket?4:0);if(!m[d.g.id]||v<m[d.g.id].v)m[d.g.id]={v,d}});return Object.values(m).sort((a,b)=>a.v-b.v).slice(0,3).map(x=>x.d)}

/* ——— Màn hình ——— */
const B=$("#bang");
function canh(){const r=B.getBoundingClientRect();document.body.style.setProperty('--cao',innerHeight-r.top+90+'px');if(!tp)return;if(rong())tp.lech(Math.min(r.right,innerWidth*.5)/2,0);else tp.lech(0,-(innerHeight-Math.max(r.top,innerHeight*.35))/2+26)}
new ResizeObserver(canh).observe(B);addEventListener("resize",canh);
function hien(b,html){buoc=b;document.body.dataset.buoc=b;hen.forEach(clearTimeout);hen=[];$("#ke").innerHTML="";B.classList.remove("im");B.innerHTML=html;$("#lai").hidden=!"123".includes(b);$("#tab").hidden="123".includes(b);veTab();if(b!=="ss"&&b!=="kq")tp?.cung();NH.lap();canh();B.querySelector("h1,h2")?.focus?.()}
const tienDo=n=>`<div class="tien"><button type="button" class="lui" data-toi="${n-1}">Quay lại</button>${[1,2,3].map(i=>`<i class="${i<=n?"x":""}"></i>`).join("")}<span>${n}/3</span></div>`;
const dem=b=>DIEM.filter(d=>hop(d,b)).length;

function mo(phat){
  hien("mo",`<h1 tabindex="-1">Chỗ tập nào hợp với anh chị?</h1><p class="phu">3 câu hỏi, khoảng 20 giây.</p><button type="button" class="cta goi" data-toi="1">Tìm chỗ cho tôi</button><div class="hai"><button type="button" class="nhe" data-toi="ss">So sánh nhanh</button><button type="button" class="nhe" data-toi="dat">Tôi trả đắt không?</button></div>`);
  if(!tp)return;tp.gio("toi");tp.chon([]);tp.nha(null);tp.troi(1);
  const cuoi=rong()?{x:1.6,z:.45,d:5.3,az:1.5,el:.1}:{x:2.3,z:-.35,d:3.1,az:1.5,el:.1};
  if(!phat||em.matches){tp.den(1);tp.bat(()=>1,.6);tp.toi(cuoi,3);return}
  tp.bat(()=>0);tp.den(1,.9);tp.toi({x:.55,z:1.95,d:1.9,az:1.95,el:.1},0);tp.toi(cuoi,9);
  const ke=t=>$("#ke").innerHTML=t?`<span>${t}</span>`:"";
  hen=[[500,()=>ke("Nhiều phòng gym lớn đã tắt đèn.")],[1900,()=>tp.den(.05,1.7)],[4300,()=>{ke(`Còn ${DIEM.length} chỗ để chọn.`);tp.bat(()=>1,1.7)}],[6400,()=>tp.den(1,2.2)],[8000,()=>{ke("");tp.phao(1.6,.2,1.5)}]].map(([t,f])=>setTimeout(f,t))}
const cangSang=()=>{tp?.den(1,1);};

function b1(){
  hien("1",`${tienDo(1)}<h2 tabindex="-1">Anh chị ở gần đâu?</h2><div class="quan" role="group" aria-label="Chọn quận">${Object.keys(QUAN).map(q=>`<button type="button" data-q="${q}" aria-pressed="${st.q===q}">${q}</button>`).join("")}</div><button type="button" class="nhe" id="gan">Dùng vị trí của tôi</button><button type="button" class="cta" id="n1" data-toi="2"></button>`);
  cangSang();tp?.gio("toi");tp?.bat(()=>1,.5);tp?.chon([]);tp?.troi(0);tp?.nha(st.o);
  nut1();if(st.o)bayO();else tp?.toi({x:.2,z:rong()?.6:0,d:rong()?27:36,az:0,el:1.05},2)}
function nut1(){const n=$("#n1");if(!n)return;n.disabled=!st.o;n.classList.toggle("goi",!!st.o);n.textContent=st.o?"Tiếp: chọn tầm tiền":"Chọn một quận"}
function bayO(){tp?.nha(st.o);tp?.toi({x:st.o[0],z:st.o[1],d:9.5,az:.35,el:.62},2)}
function chonQ(q){st.q=q;st.gps=false;st.o=QUAN[q];document.querySelectorAll("[data-q]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.q===q));document.querySelector(`.quan [data-q="${q}"]`)?.scrollIntoView({behavior:em.matches?"auto":"smooth",inline:"center",block:"nearest"});nut1();bayO()}
function dinhVi(){const b=$("#gan");if(!navigator.geolocation){b.textContent="Máy không cho định vị. Chọn quận giúp em.";return}b.textContent="Đang tìm…";
  navigator.geolocation.getCurrentPosition(p=>{const o=km(p.coords.latitude,p.coords.longitude);if(Math.hypot(...o)>28){b.textContent="Anh chị đang ở ngoài TP.HCM. Chọn quận muốn tập nhé.";return}
    let g=null;for(const q in QUAN){const d=Math.hypot(QUAN[q][0]-o[0],QUAN[q][1]-o[1]);if(!g||d<g[0])g=[d,q]}chonQ(g[1]);st.o=o;st.gps=true;b.textContent="Đã thấy vị trí của anh chị";bayO()},()=>{b.textContent="Chưa lấy được vị trí. Chọn quận giúp em."},{timeout:9000,maximumAge:3e5})}

function b2(){
  hien("2",`${tienDo(2)}<h2 tabindex="-1">Mỗi tháng trả được bao nhiêu?</h2><p class="gia" id="gia"></p><input type="range" id="kt" min="0" max="${TIEN.length-1}" value="${st.tien}" aria-label="Số tiền mỗi tháng"><p class="phu" id="con" role="status"></p><button type="button" class="cta goi" data-toi="3">Tiếp: chọn giờ tập</button>`);
  tp?.gio("toi");tp?.troi(.8);tp?.nha(st.o);tp?.toi({x:st.o[0],z:st.o[1],d:9,el:.3,az:tp.may.az+.6},2.4);keo()}
function keo(){const t=TIEN[st.tien];$("#gia").innerHTML=t>=1e6?`${so1(t/1e6)}<small>triệu</small>`:`${t/1e3}<small>nghìn</small>`;$("#kt").setAttribute("aria-valuetext",vnd(t));$("#con").textContent=`Còn ${dem(2)} chỗ hợp.`;tp?.bat(d=>hop(d,2)?1:0,.25)}

function b3(){
  hien("3",`${tienDo(3)}<h2 tabindex="-1">Hay tập giờ nào?</h2><div class="gio" role="group" aria-label="Chọn giờ">${Object.entries(GIO).map(([k,[t,s]])=>`<button type="button" data-gio="${k}" aria-pressed="${st.gio===k}"><svg viewBox="0 0 24 24" aria-hidden="true">${s}</svg>${t}</button>`).join("")}</div><button type="button" class="cong" id="nu" aria-pressed="${st.nu}"><i></i>Cần khu riêng cho nữ</button><p class="phu" id="con" role="status"></p><button type="button" class="cta" id="n3" data-toi="kq"></button>`);
  tp?.troi(1);tp?.toi({x:st.o[0],z:st.o[1],d:6.5,el:.12,az:1.5},2.8);giay()}
function giay(){if(st.gio)tp?.gio(st.gio);tp?.bat(d=>hop(d)?1:0,.4);document.querySelectorAll("[data-gio]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.gio===st.gio));$("#nu").setAttribute("aria-pressed",st.nu);
  const n=$("#n3"),c=dem();n.disabled=!st.gio;n.classList.toggle("goi",!!st.gio);n.textContent=st.gio?"Bay tới chỗ hợp nhất":"Chọn một giờ ở trên";$("#con").textContent=c?`Còn ${c} chỗ hợp.`:"Chưa còn chỗ nào. Thử giờ khác hoặc tăng tiền."}

function ketQua(){
  st.kq=timKQ();st.i=0;history.replaceState(null,"","#"+[encodeURIComponent(st.q),st.tien,st.gio,+st.nu].join("/"));
  if(!st.kq.length){const len=st.tien<TIEN.length-1;hien("kq",`<h2 tabindex="-1">Chưa có chỗ nào hợp cả ba điều</h2><p class="phu">${st.nu?"Ít phòng có khu riêng cho nữ.":st.gio==="khuya"?"Ít phòng mở nửa đêm.":"Tầm tiền này hơi thấp."} Nới một điều là có.</p>${len?'<button type="button" class="cta goi" id="noi">Tăng tầm tiền một bậc</button>':""}<button type="button" class="nhe" data-toi="3">Đổi giờ tập</button>`);tp?.toi({d:18,el:.5},2);return}
  tp?.bat(d=>st.kq.includes(d)?1:hop(d)?.4:0,.3);tp?.nha(st.o);veKQ(true);setTimeout(()=>{if(buoc==="kq"){const d=st.kq[st.i];tp?.phao(d.x,d.z,.75)}},em.matches?0:3300)}
function lyDo(d){const a=[],k=st.kq;a.push(`Cách ${st.gps?"anh chị":"giữa "+st.q} khoảng ${so1(Math.max(.1,xa(d)))} km`);if(d.c[3]===0&&d.c[4]===24)a.push("Mở 24/24");else if(d.c[3]===undefined)a.push("Giờ mở chưa ghi, nhớ gọi");else a.push(gio(d.c));
  if(k.length>1&&d.p===Math.min(...k.map(x=>x.p)))a.push("Rẻ nhất trong nhóm");if(d.g.mienphi)a.push(`Thử ${d.g.mienphi}`);if(st.nu)a.push("Có khu nữ");return a}
function bayToi(d,lan){tp?.phoQuanh(d.x,d.z);tp?.chon([d.i]);tp?.troi(1.6);tp?.toi({x:d.x,z:d.z,d:rong()?2.1:2.7,el:.24,az:(tp.may.az||0)+(lan?1.1:.7)},lan?3.4:2.6)}
const duong=d=>`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(d.g.ten+", "+d.c[1]+", "+d.c[2]+", TP.HCM")}`;
const NUT={ss:'<path d="M12 4v16M5 8h14M5 8l-2.500 6h5zM19 8l-2.500 6h5zM8 20h8"/>',luu:'<path d="M12 20s-7.500-4.600-7.500-10A4.200 4.200 0 0 1 12 7.500 4.200 4.200 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z"/>',gui:'<path d="M12 15V4M8 8l4-4 4 4M5 13v6h14v-6"/>',tim:'<circle cx="11" cy="11" r="6.500"/><path d="M16 16l4.500 4.500"/>',dat:'<path d="M12 3v18M16.500 7.500c-.8-1.500-2.500-2-4.500-2-2.500 0-4.300 1.100-4.300 3 0 4.300 9 2.200 9 6.700 0 2-2 3.300-4.700 3.300-2.300 0-4.100-.8-4.900-2.500"/>',them:'<path d="M4 7h16M4 12h16M4 17h16"/>'},svg=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${NUT[k]}</svg>`;
function the(d,top){return`<div class="hang1"><h2 tabindex="-1">${esc(d.g.ten)}</h2><p class="p">${d.p==null?"Chưa rõ giá":vnd(d.p)}<small>${d.p==null?"hỏi phòng":d.g.id==="cf"?"8 buổi":d.g.camket?`1 tháng, ký ${d.g.camket} tháng`:"1 tháng"}</small></p></div><p class="phu">${esc(d.c[1])}, ${esc(d.c[2])}</p>
 <div class="ly">${top?lyDo(d).map(x=>`<span>${esc(x)}</span>`).join(""):`<span>${gio(d.c)}</span>`}${anhCua(d)?`<button type="button" class="tron-anh" data-video="${d.i}">${theAnh(anhCua(d),"")}Xem phòng</button>`:""}<button type="button" data-mo="lan">Đi lần đầu cần gì?</button><button type="button" class="do" data-mo="biet">${CANH}Coi chừng</button></div>
 <a class="cta" href="${duong(d)}" target="_blank" rel="noopener">Chỉ đường tới đây</a><div class="ba"><button type="button" class="nhe" id="so">${svg("ss")}So sánh</button><button type="button" class="nhe" id="luu" aria-pressed="${LUU.co(d)}">${svg("luu")}<span>${LUU.co(d)?"Đã lưu":"Lưu"}</span></button><button type="button" class="nhe" id="gui">${svg("gui")}Gửi</button></div>`}
function veKQ(lan){const d=st.kq[st.i];st.xem=d;hien("kq",the(d,true)+(st.kq.length>1?`<div class="top" role="group" aria-label="Ba chỗ hợp nhất">${st.kq.map((x,i)=>`<button type="button" data-kq="${i}" aria-pressed="${i===st.i}"><b>${i+1}. ${esc(x.g.ten)}</b>${vnd(x.p)}</button>`).join("")}</div>`:""));if(!lan)B.classList.add("im");if(st.o)tp?.cung(st.kq.map(x=>[st.o,[x.x,x.z],x===d?"#ffd23f":"#6fb7ff"]));bayToi(d,lan)}

function bayTuDo(){st.xem=null;hien("bay",`<h2 tabindex="-1">Chạm vào một cột sáng</h2><p class="phu">Kéo để bay, chụm hai ngón để tới gần.</p><div class="ly gios" role="group" aria-label="Đổi giờ">${[["sang","Bình minh"],["ngay","Ban ngày"],["chieu","Hoàng hôn"],["toi","Tối"],["khuya","Khuya"]].map(([k,t])=>`<button type="button" data-troi="${k}" aria-pressed="${k==="toi"}">${t}</button>`).join("")}</div><button type="button" class="cta goi" data-toi="1">Tìm chỗ hợp cho tôi</button>`);cangSang();tp?.gio("toi");tp?.bat(()=>1,.5);tp?.chon([]);tp?.nha(null);tp?.troi(.6);tp?.toi({x:.6,z:1.4,d:8,el:.26,az:1.4},2.4)}
function xemChiec(d){st.xem=d;hien("xem",the(d,false));tp?.gio(buoc0gio());tp?.bat(x=>x.i===d.i?1:.5);bayToi(d);setTimeout(()=>buoc==="xem"&&st.xem===d&&tp?.phao(d.x,d.z,.6),em.matches?0:2700)}
const buoc0gio=()=>st.gio||"toi";

/* ——— So sánh nhanh ——— */
const MAU=["#ffd23f","#5fd4ff"];
/* ——— Ảnh thật của phòng, lấy thẳng từ video YouTube ghi trong anh.js ———
   Chi nhánh chưa có video thì mượn chi nhánh gần nhất cùng hệ thống và ghi rõ tên chi nhánh đó. */
const anhCua=d=>{const a=ANH[d.g.id];if(!a)return null;const e=DIEM.filter(x=>x.g===d.g&&a.cn[x.c[1]]).sort((x,y)=>Math.hypot(x.x-d.x,x.z-d.z)-Math.hypot(y.x-d.x,y.z-d.z))[0];if(!e)return null;const[id,k,kieu,y]=a.cn[e.c[1]];return{id,k,kieu,y,kenh:a.kenh,o:e,muon:e!==d}};
const theAnh=(a,alt)=>`<img class="k${a.kieu}" src="https://i.ytimg.com/vi/${a.id}/maxres${a.k}.jpg" data-hq="https://i.ytimg.com/vi/${a.id}/hq${a.k}.jpg" alt="${esc(alt)}" decoding="async"${a.y==null?"":` style="transform-origin:50% ${a.y}%"`}>`;
/* YouTube trả ảnh xám rộng 120 khi không có khung hình nét, nên phải xem cả lúc tải xong */
["error","load"].forEach(t=>document.addEventListener(t,e=>{const i=e.target;if(i.tagName!=="IMG"||!i.dataset.hq||t==="load"&&i.naturalWidth>120)return;if(!i.classList.contains("hq")){i.classList.add("hq");i.src=i.dataset.hq}else{i.closest(".o-anh,.tron-anh")?.classList.add("mat");i.remove()}},true));
const oAnh=(d,i)=>{const a=anhCua(d),ten=`<b>${esc(d.g.ten)}</b>`;return`<div class="o-anh${a?"":" mat"}" style="--m:${MAU[i]}">${a?`${theAnh(a,`Bên trong ${d.g.ten}, chi nhánh ${a.o.c[1]}`)}<button type="button" class="chieu" data-video="${d.i}" aria-label="Xem video ${esc(d.g.ten)}"><i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg></i>${a.muon?`<small>Ảnh: ${esc(a.o.c[2])}</small>`:""}</button>`:`<a class="chieu" href="${d.g.web}" target="_blank" rel="noopener"><small>Chưa có ảnh. Xem trên trang của phòng</small></a>`}<button type="button" class="doi" data-chonss="${i}" aria-label="${esc(d.g.ten)}, ${esc(d.c[2])}. Đổi phòng khác">${ten}<span>${esc(d.c[2])}. <u>Đổi</u></span></button></div>`};
function macDinhSS(a){const co=x=>x&&x.p!=null,ung=[a,...st.kq,...LUU.diem()].filter(co),re=DIEM.filter(co).sort((x,y)=>x.p-y.p),r=[];[...ung,re[0],DIEM.find(d=>d.g.id==="citi"&&co(d)),re.at(-1)].forEach(d=>{if(co(d)&&r.length<2&&!r.some(x=>x.g===d.g))r.push(d)});if(!a&&!st.kq.length&&!LUU.ds.length&&r.length===2){let g=1e9,k=r;DIEM.filter(x=>x.g===r[0].g).forEach(x=>DIEM.filter(y=>y.g===r[1].g).forEach(y=>{const l=Math.hypot(x.x-y.x,x.z-y.z);if(l<g){g=l;k=[x,y]}}));return k.map(d=>d.i)}return r.map(d=>d.i)}
function soSanh(giu){if(!st.ss)st.ss=macDinhSS();const[a,b]=st.ss.map(i=>DIEM[i]),n=st.th,A=tinh(a,n),Z=tinh(b,n),lech=Z.tong-A.tong,t=lech>=0?a:b,k=lech>=0?0:1;
  const o=(x,y,hon)=>`<td class="${hon===0?"hon":""}">${x}</td>`,h2=(l,x,y,w)=>`<tr>${o(x,y,w===0?0:1)}<th scope="row">${l}</th>${o(y,x,w===1?0:1)}</tr>`;
  const mo=d=>d.c[3]===undefined?null:d.c[4]-d.c[3],ma=mo(a),mb=mo(b),ho=(x,y,nho)=>x==null||y==null||x===y?-1:(x<y)===nho?0:1;
  hien("ss",`<h2 tabindex="-1">${lech?`${esc(t.g.ten)} rẻ hơn ${vnd(Math.abs(lech))}`:"Hai chỗ bằng tiền nhau"}</h2>
  <div class="thang" role="group" aria-label="Số tháng muốn tập">${[1,3,6,12].map(m=>`<button type="button" data-th="${m}" aria-pressed="${m===n}">${m} tháng</button>`).join("")}</div>
  <div class="hinh">${[a,b].map(oAnh).join("")}</div>
  <table class="ss"><thead class="an"><tr>${[a,b].map((d,i)=>`${i?"<td></td>":""}<th scope="col">${esc(d.g.ten)}</th>`).join("")}</tr></thead><tbody>
  ${h2("Tổng tiền",`<b>${vnd(A.tong)}</b>`,`<b>${vnd(Z.tong)}</b>`,ho(A.tong,Z.tong,true))}${h2("Trả lần đầu",vnd(A.truoc),vnd(Z.truoc),ho(A.truoc,Z.truoc,true))}${h2("Giờ mở",gio(a.c).replace("Giờ mở chưa ghi","Chưa ghi").replace("Mở ",""),gio(b.c).replace("Giờ mở chưa ghi","Chưa ghi").replace("Mở ",""),ho(ma,mb,false))}${st.o?h2(st.gps?"Cách mình":"Cách "+st.q,so1(xa(a))+" km",so1(xa(b))+" km",ho(xa(a),xa(b),true)):""}</tbody></table>
  <button type="button" class="cta" data-xem="${t.i}">Xem ${esc(t.g.ten)}</button><div class="hai"><button type="button" class="nhe" data-mo="kysau">Khác nhau gì nữa?</button><button type="button" class="nhe" id="guiss">${svg("gui")}Gửi kèo này</button></div>`);
  if(giu)B.classList.add("im");history.replaceState(null,"",`#so/${LUU.khoa(a)}/${LUU.khoa(b)}/${n}`.replace(/ /g,"_"));if(!tp)return;
  const mx=Math.max(A.tong,Z.tong),dx=b.x-a.x,dz=b.z-a.z,L=Math.hypot(dx,dz);tp.den(1,1);tp.gio("toi");tp.nha(null);tp.bat(d=>st.ss.includes(d.i)?1:.12);tp.chon(st.ss,{deu:1,mau:MAU,cao:[A,Z].map(x=>.35+1.5*x.tong/mx)});tp.cung([[[a.x,a.z],[b.x,b.z],"#fff1cf"]]);tp.troi(0);
  if(!giu)tp.toi({x:(a.x+b.x)/2,z:(a.z+b.z)/2,d:Math.min(38,Math.max(2.4,L*(rong()?2.1:5.6))),az:Math.atan2(-dz,dx),el:rong()?.24:.3},2.6)}

/* ——— Tôi trả đắt không? ——— */
function datKhong(){hien("dat",`<h2 tabindex="-1">Anh chị đang trả bao nhiêu?</h2><label class="nhap"><input id="tra" inputmode="numeric" autocomplete="off" maxlength="11" placeholder="6.000.000" aria-label="Tổng tiền đã trả, đồng" value="${st.tra?st.tra.toLocaleString("vi-VN"):""}"><span>đ</span></label><p class="phu">Cho bao lâu?</p><div class="thang" role="group" aria-label="Số tháng">${[1,3,6,12,24].map(m=>`<button type="button" data-trath="${m}" aria-pressed="${m===st.trath}">${m} tháng</button>`).join("")}</div><button type="button" class="cta" id="cham">So với cả thành phố</button>`);cangSang();tp?.gio("khuya");tp?.bat(()=>1,.5);tp?.chon([]);tp?.nha(null);tp?.troi(1);tp?.toi({x:.8,z:1,d:6.5,az:2.2,el:.13},2.6);nutCham()}
const nutCham=()=>{const n=$("#cham");if(n){n.disabled=!(st.tra>=5e4);n.classList.toggle("goi",!n.disabled)}};
const bang=()=>GYMS.filter(g=>g.plans.length).map(g=>{const d=DIEM.filter(x=>x.g===g).sort((a,b)=>a.p-b.p)[0];return d&&{d,t:tinh(d,st.trath)}}).filter(Boolean).sort((a,b)=>a.t.tong-b.t.tong);
function chamDiem(){const ds=bang(),re=ds.filter(x=>x.t.tong<st.tra),n=ds.length,k=re.length,ti=k/n;st.cham={n,k,ds};
  const cau=k===0?`Rẻ hơn cả ${n} thương hiệu trong trang`:k===n?`Đắt hơn cả ${n} thương hiệu trong trang`:`Có ${k} trên ${n} thương hiệu rẻ hơn chỗ anh chị`;
  hien("cham",`<h2 tabindex="-1">${cau}</h2><div class="thuoc" role="img" aria-label="${cau}">${ds.map(x=>`<i class="${x.t.tong<st.tra?"re":""}"></i>`).join("")}</div><p class="phu">${vnd(st.tra)} cho ${st.trath} tháng${st.trath>1?`, tức ${vnd(st.tra/st.trath)} một tháng`:""}. ${k?`Rẻ nhất là ${esc(ds[0].d.g.ten)}, ${vnd(ds[0].t.tong)}.`:"Giữ chỗ này là lời."}</p>${k?`<button type="button" class="cta" data-mo="rehon">Xem ${k} chỗ rẻ hơn</button>`:'<button type="button" class="cta" id="guicham">Khoe với bạn bè</button>'}<div class="hai">${k?`<button type="button" class="nhe" id="guicham">${svg("gui")}Gửi kết quả</button>`:'<button type="button" class="nhe" data-toi="ss">So sánh nhanh</button>'}<button type="button" class="nhe" data-mo="bao">Góp giá này</button></div><p class="nho2">Chỉ so tiền, chưa so tiện nghi.</p>`);
  const id=new Set(re.map(x=>x.d.g.id));tp?.bat(d=>id.has(d.g.id)?1:0,.9);tp?.gio(ti>.5?"chieu":"toi");tp?.toi({x:.4,z:.8,d:8,az:1.45,el:.16},3);if(!k)tp?.phao(.5,1.2,1.6)}

/* ——— Xem phim: ẩn hết nút, máy quay tự bay ——— */
function phim(){hien("phim","");document.body.classList.add("phim");const ke=t=>$("#ke").innerHTML=t?`<span>${t}</span>`:"";if(!tp){thoiPhim();return}
  const co=DIEM.filter(d=>d.p!=null).sort((a,b)=>a.p-b.p),gan=p=>co.filter(d=>d.p===p).sort((a,b)=>Math.hypot(a.x,a.z)-Math.hypot(b.x,b.z))[0],re=gan(co[0].p),mac=gan(co.at(-1).p),ca=DIEM.filter(d=>d.c[3]===0&&d.c[4]===24),L=tp.MOC[0][1];tp.chon([]);tp.nha(null);tp.troi(1.6);tp.den(1,1);
  const C=[[0,()=>{tp.gio("chieu");tp.bat(()=>0);tp.toi({x:L[0],z:L[1],d:1.7,az:1.2,el:.12},0);tp.toi({x:L[0],z:L[1],d:2.6,az:1.9,el:.16},5);ke("Sài Gòn có bao nhiêu chỗ tập?")}],
   [4200,()=>{tp.gio("toi");tp.bat(()=>1,1.6);tp.toi({x:.6,z:1.2,d:7.5,az:1.5,el:.15},4.5);ke(`${DIEM.length} chỗ trong trang này.`)}],
   [9200,()=>{tp.bat(d=>d.i===re.i?1:.15);tp.chon([re.i]);bayPhim(re);ke(`Rẻ nhất trang: ${vnd(re.p)} một tháng.`)}],
   [14200,()=>{tp.bat(d=>d.i===mac.i?1:.15);tp.chon([mac.i]);bayPhim(mac);ke(`Đắt nhất trang: ${vnd(mac.p)} một tháng.`)}],
   [19200,()=>{tp.chon([]);tp.gio("khuya");tp.bat(d=>ca.includes(d)?1:0,.8);tp.toi({x:.4,z:.6,d:12,az:1.1,el:.3},4);ke(`${ca.length} chỗ mở cả đêm.`)}],
   [24200,()=>{tp.gio("toi");tp.bat(()=>1,.8);tp.toi({x:.75,z:1.4,d:4.8,az:1.6,el:.1},4);ke("Chỗ nào hợp với bạn?")}],[27000,()=>tp.phao(.4,1.3,1.6)],[32500,thoiPhim]];
  hen=C.map(([t,f])=>setTimeout(f,t))}
const bayPhim=d=>{tp.phoQuanh(d.x,d.z);tp.toi({x:d.x,z:d.z,d:2,el:.2,az:tp.may.az+.9},3.6)};
function thoiPhim(){document.body.classList.remove("phim");history.replaceState(null,"",location.pathname);mo()}

/* ——— Ảnh để gửi ——— */
async function anh(loai){const W=1080,H=1350;await document.fonts.load("700 80px BC","Ưđ");const c=tp?tp.chup(W,H,.34):Object.assign(document.createElement("canvas"),{width:W,height:H}),x=c.getContext("2d");
  if(!tp){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,"#050b22");g.addColorStop(.5,"#1b4785");g.addColorStop(.62,"#c97f63");g.addColorStop(.64,"#0b1628");x.fillStyle=g;x.fillRect(0,0,W,H)}
  let g=x.createLinearGradient(0,H*.42,0,H);g.addColorStop(0,"rgba(4,9,24,0)");g.addColorStop(.45,"rgba(4,9,24,.82)");g.addColorStop(1,"rgba(4,9,24,.96)");x.fillStyle=g;x.fillRect(0,H*.42,W,H*.58);g=x.createLinearGradient(0,0,0,190);g.addColorStop(0,"rgba(4,9,24,.7)");g.addColorStop(1,"rgba(4,9,24,0)");x.fillStyle=g;x.fillRect(0,0,W,190);
  const chu=(t,X,Y,co,m="#fff",f="BC",w=700,rong=W-128)=>{x.font=`${w} ${co}px ${f}`;x.fillStyle=m;const tu=t.split(" ");let d="";for(const u of tu){if(x.measureText(d+u).width>rong&&d){x.fillText(d.trim(),X,Y);Y+=co*1.08;d=""}d+=u+" "}x.fillText(d.trim(),X,Y);return Y+co*1.08};
  chu("Đi Lần Đầu",64,96,50);let y=H*.62;
  if(loai==="kq"){const d=st.xem;y=chu(st.q&&buoc==="kq"?`Chỗ tập hợp với mình ở ${st.q}`:"Chỗ tập mình đang nhắm",64,y,48,"#fff","B",400);y=chu(d.g.ten,64,y+62,124);y=chu(d.p==null?"Chưa rõ giá":`${vnd(d.p)} một tháng`,64,y-14,78,"#ffd23f");chu(`${d.c[1]}, ${d.c[2]}`,64,y,42,"#fff","B",400)}
  if(loai==="ss"){const[a,b]=st.ss.map(i=>DIEM[i]),A=tinh(a,st.th),Z=tinh(b,st.th),l=Math.abs(A.tong-Z.tong);y=chu(`Tập ${st.th} tháng, chênh nhau`,64,y,50,"#fff","B",400);y=chu(vnd(l),64,y+84,150);[[a,A],[b,Z]].forEach(([d,t],i)=>{chu(d.g.ten,64+i*486,y-40,54,MAU[i],"BC",700,460);chu(vnd(t.tong),64+i*486,y+30,66)})}
  if(loai==="cham"){const{n,k}=st.cham;y=chu("Tiền tập của mình",64,y,50,"#fff","B",400);y=chu(k===0?`Rẻ hơn cả ${n} thương hiệu`:k===n?`Đắt hơn cả ${n} thương hiệu`:`${k} trên ${n} thương hiệu rẻ hơn`,64,y+66,112);chu(`${vnd(st.tra)} cho ${st.trath} tháng`,64,y,56,"#ffd23f")}
  chu("kyotachau-ops.github.io/web-mau/gym-tphcm",64,H-92,40,"#fff","BC",600);chu(`Giá tra ngày ${NGAY_TRA} trên trang của phòng. Bản đồ © OpenStreetMap contributors`,64,H-44,25,"#cdd7ea","B",400);
  return new Promise(r=>c.toBlob(r,"image/jpeg",.92))}
let tepAnh=null;
async function moAnh(loai){const u=location.href;moTam("anh");try{const b=await anh(loai);tepAnh=new File([b],"di-lan-dau.jpg",{type:"image/jpeg"});const l=URL.createObjectURL(b);if(D.open&&$("#khung")){$("#khung").innerHTML=`<img src="${l}" alt="Ảnh để gửi">`;$("#tai").href=l;$("#tai").hidden=false}$("#guian").onclick=async()=>{try{if(navigator.canShare?.({files:[tepAnh]}))await navigator.share({files:[tepAnh],text:u});else if(navigator.share)await navigator.share({url:u});else{await navigator.clipboard.writeText(u);$("#guian").textContent="Đã chép link"}}catch(e){if(e.name!=="AbortError")$("#guian").textContent="Bấm Lưu ảnh giúp em"}}}catch(e){console.warn(e);if($("#khung"))$("#khung").textContent="Máy này không tạo được ảnh. Chép link trên thanh địa chỉ nhé."}}

/* ——— Âm thanh, mặc định tắt ——— */
const AM={c:null,bat:false,doi(){this.bat=!this.bat;if(this.bat&&!this.c){const c=this.c=new(window.AudioContext||webkitAudioContext)(),m=this.m=c.createGain();m.gain.value=0;m.connect(c.destination);const f=c.createBiquadFilter();f.type="lowpass";f.frequency.value=420;f.connect(m);[55,82.4,110,164.8,220.6].forEach((h,i)=>{const o=c.createOscillator(),g=c.createGain(),l=c.createOscillator(),lg=c.createGain();o.type=i<2?"sine":"triangle";o.frequency.value=h;g.gain.value=.09/(1+i*.5);l.frequency.value=.05+i*.03;lg.gain.value=.03/(1+i*.5);l.connect(lg).connect(g.gain);o.connect(g).connect(f);o.start();l.start()});const n=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;this.n=n}this.c.resume();this.m.gain.linearRampToValueAtTime(this.bat?.8:0,this.c.currentTime+.8)},
 vut(s=2.2){if(!this.bat)return;const c=this.c,t=c.currentTime,o=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();o.buffer=this.n;o.loop=true;f.type="bandpass";f.Q.value=.8;f.frequency.setValueAtTime(180,t);f.frequency.exponentialRampToValueAtTime(1100,t+s*.5);f.frequency.exponentialRampToValueAtTime(160,t+s);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.16,t+s*.5);g.gain.exponentialRampToValueAtTime(.0001,t+s);o.connect(f).connect(g).connect(this.m);o.start();o.stop(t+s)},
 not(h=660){if(!this.bat)return;const c=this.c,t=c.currentTime,o=c.createOscillator(),g=c.createGain();o.frequency.value=h;g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.0001,t+.5);o.connect(g).connect(this.m);o.start();o.stop(t+.5)}};

/* ——— Thanh dưới cùng ——— */
const TAB=[["tim","Tìm chỗ","1"],["ss","So sánh","ss"],["dat","Đắt không?","dat"],["luu","Đã lưu",""],["them","Thêm",""]];
function veTab(){$("#tab").innerHTML=TAB.map(([k,t,d])=>`<button type="button" ${d?`data-toi="${d}"`:`data-mo="${k==="luu"?"daluu":"menu"}"`} ${(k==="ss"&&buoc==="ss")||(k==="dat"&&(buoc==="dat"||buoc==="cham"))?'aria-current="page"':""}>${svg(k)}<span>${t}</span>${k==="luu"&&LUU.ds.length?`<i>${LUU.ds.length}</i>`:""}</button>`).join("")}
const DI={0:()=>mo(),1:b1,2:b2,3:b3,kq:ketQua,bay:bayTuDo,ss:()=>soSanh(),dat:datKhong,phim};

/* ——— Nhãn trên bản đồ ——— */
const NH={ds:[],lap(){const o=$("#nhan");o.innerHTML="";this.ds=[];this.nut=[];if(!tp)return;
  if(buoc==="1"){for(const q in QUAN)this.ds.push({q,p:QUAN[q],u:DIEM.filter(d=>d.c[2]===q).length});this.ds.sort((a,b)=>b.u-a.u);o.innerHTML=this.ds.map(d=>`<button type="button" class="qn" tabindex="-1" data-q="${d.q}" aria-pressed="${st.q===d.q}">${d.q}</button>`).join("")+(st.o?"":'<span class="ngon"></span>')}
  else if(buoc==="kq"&&st.kq.length>1){this.ds=st.kq.map((d,i)=>({p:[d.x,d.z],y:1,i}));o.innerHTML=this.ds.map(d=>`<button type="button" class="so${d.i===st.i?" nhat":""}" data-kq="${d.i}" aria-label="Chỗ thứ ${d.i+1}"><b>${d.i+1}</b></button>`).join("")}
  else if((buoc==="bay"||buoc==="mo"||buoc==="phim")&&tp){this.ds=tp.MOC.map(m=>({p:m[1],cao:m[2]}));o.innerHTML=tp.MOC.map(m=>`<span class="moc">${m[0]}</span>`).join("")}
  else if(buoc==="ss"){this.ds=st.ss.map((i,k)=>({p:[DIEM[i].x,DIEM[i].z],y:.5}));o.innerHTML=st.ss.map((i,k)=>`<span class="ten" style="--m:${MAU[k]}">${esc(DIEM[i].g.ten)}</span>`).join("")}
  this.nut=[...o.children]},
 ve(){if(!this.ds.length)return;const day=rong()?innerHeight:B.getBoundingClientRect().top,trai=rong()?B.getBoundingClientRect().right:0,o=[];
  this.ds.forEach((d,k)=>{const n=this.nut[k],a=tp.chieu(d.p[0],d.p[1],d.cao?d.cao+tp.may.d*.012:d.y?tp.may.d*.17*d.y:0);n.w??=n.offsetWidth;n.c??=n.offsetHeight;const chon=d.q&&d.q===st.q;let ok=a&&a[1]>60&&a[1]<day-14&&a[0]>trai+8&&a[0]<innerWidth-8;
   if(ok&&d.cao)ok=tp.may.d<11;if(ok&&d.q&&!chon)ok=!o.some(b=>Math.abs(b[0]-a[0])<(b[2]+n.w)/2-14&&Math.abs(b[1]-a[1])<22);if(ok)o.push([a[0],a[1],n.w]);n.style.visibility=ok?"":"hidden";if(a&&d.y===.5){a[0]=Math.min(innerWidth-n.w/2-8,Math.max(trai+n.w/2+8,a[0]));a[1]=Math.max(rong()?96:112,a[1]);n.style.visibility=""}if(a)n.style.transform=`translate(${a[0]-n.w/2}px,${a[1]-n.c/2}px)`});
  const g=$("#nhan .ngon");if(g){if(st.o)g.remove();else{const a=tp.chieu(...QUAN["Quận 3"]);if(a)g.style.transform=`translate(${a[0]-26}px,${a[1]+4}px)`}}}};

/* ——— Tấm chữ, chỉ hiện khi bấm ——— */
const nguon=g=>`<p class="nguon">Nguồn: <a href="${g.web}" target="_blank" rel="noopener">trang của phòng</a>${g.chinhsach?`, <a href="${g.chinhsach}" target="_blank" rel="noopener">chính sách hoàn phí</a>`:""}${g.tin?`, <a href="${g.tin}" target="_blank" rel="noopener">tin Tuổi Trẻ</a>`:""}. Tra ngày ${NGAY_TRA}.</p>`;
const li=a=>`<ul class="ds">${a.map(x=>`<li>${x}</li>`).join("")}</ul>`,gap=(a,n)=>a.map(x=>`<details name="${n}"><summary>${x[0]}</summary><div class="gn">${x[1]}</div></details>`).join("");
const luuY=g=>[g.cong&&`Chưa gồm ${g.cong}.`,g.khoang,g.camket&&`Trả từng tháng nhưng phải ký hợp đồng ${g.camket} tháng.`,!g.plans.length&&g.tu].filter(Boolean);
const TAM={
 biet:d=>["Coi chừng",li([...luuY(d.g),...d.g.biet].map(esc))+nguon(d.g)],
 lan:d=>{const g=d.g;return["Đi lần đầu cần gì?",gap([["Gửi xe",`<p>${esc(g.xe||"Trang không ghi. Nhớ hỏi trước.")}</p>`],["Tập thử",`<p>${esc(g.thu||"Trang không ghi. Nhớ hỏi trước.")}</p>`],["Các gói",`<p>${g.plans.length?g.plans.map(p=>`${p.m===1&&g.id==="cf"?"8 buổi":p.m+" tháng"}: <b>${vnd(p.m===1?d.p:p.p)}</b>${p.n?` (${esc(p.n)})`:""}`).join("<br>"):esc(g.tu||"Phòng chưa ghi giá.")}</p>${luuY(g).length?`<p>${luuY(g).map(esc).join(" ")}</p>`:""}`],["Có gì",`<p>${g.co.map(esc).join(". ")}.</p>`],["Hợp ai",`<p>Hợp: ${esc(thuong(g.hop))}.</p><p>Không hợp: ${esc(thuong(g.khonghop))}.</p>`],["Mang gì, nói gì?","<p>Giày sạch, khăn, nước, ổ khóa nhỏ, căn cước.</p><p>Tới quầy nói: “Em tập lần đầu, cho em đi xem một vòng trước.”</p>"]],"lan")+`<div class="mn" style="margin-top:14px"><button type="button" class="b" data-mo="ky">5 câu hỏi trước khi ký</button><button type="button" data-mo="bao">Báo giá anh chị đang trả</button></div>`+nguon(g)]},
 menu:()=>["Mục lục",`<div class="mn"><button type="button" class="a" data-toi="1">Tìm chỗ cho tôi</button><button type="button" data-toi="phim">Xem phim 30 giây</button><button type="button" data-toi="bay">Tự bay xem thành phố</button><button type="button" id="am">${AM.bat?"Tắt":"Bật"} âm thanh</button><button type="button" data-mo="timten">Tìm theo tên, tên đường</button><button type="button" class="b" data-mo="ky">Trước khi ký</button><button type="button" data-mo="dong">Phòng đã đóng</button><button type="button" data-mo="bao">Báo giá anh chị đang trả</button><a href="bang.html">Bảng giá theo số tháng</a><button type="button" data-mo="ve">Số liệu từ đâu</button></div>`],
 timten:()=>["Tìm phòng",oTim()],
 chonss:()=>["Chọn phòng để so",oTim(true)],
 daluu:()=>{const a=LUU.diem();return["Đã lưu",a.length?`<div class="dm">${a.map(d=>dong(d)).join("")}</div>${new Set(a.filter(d=>d.p!=null).map(d=>d.g.id)).size>1?'<div class="mn" style="margin-top:14px"><button type="button" class="a" id="ssluu">So sánh hai chỗ mới lưu</button></div>':""}`:`<p class="lon">Chưa lưu chỗ nào.</p><p>Thấy chỗ ưng thì bấm Lưu, lần sau mở lại ở đây.</p><div class="mn" style="margin-top:14px"><button type="button" class="a" data-toi="1">Tìm chỗ cho tôi</button></div>`]},
 rehon:()=>["Rẻ hơn chỗ anh chị",`<p>Cho ${st.trath} tháng tập.</p><div class="dm">${st.cham.ds.filter(x=>x.t.tong<st.tra).map(x=>dong(x.d,vnd(x.t.tong),x.t.cach)).join("")}</div>`],
 video:()=>{const d=DIEM[st.vi],a=anhCua(d),kia=buoc==="ss"?st.ss.map(i=>DIEM[i]).find(x=>x!==d&&anhCua(x)):null;return[d.g.ten,`<div class="phat k${a.kieu}"><iframe src="https://www.youtube-nocookie.com/embed/${a.id}?autoplay=1&playsinline=1&rel=0" title="Video ${esc(d.g.ten)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div><p class="nguon">${a.muon?`Chi nhánh ${esc(d.c[1])} chưa có video. Đây là chi nhánh ${esc(a.o.c[1])}, ${esc(a.o.c[2])}.`:`Chi nhánh ${esc(d.c[1])}, ${esc(d.c[2])}.`} Video của kênh <a href="https://www.youtube.com/watch?v=${a.id}" target="_blank" rel="noopener">${esc(a.kenh)} trên YouTube</a>.</p>${kia?`<div class="mn" style="margin-top:12px"><button type="button" class="a" data-video="${kia.i}">Xem ${esc(kia.g.ten)}</button></div>`:""}`]},
 kysau:()=>{const[a,b]=st.ss.map(i=>DIEM[i]);return["Khác nhau gì nữa?",[a,b].map(d=>`<h3 class="lon">${esc(d.g.ten)}</h3>${li([`Cách trả rẻ nhất cho ${st.th} tháng: ${tinh(d,st.th).cach}.`,`Gửi xe: ${esc(d.g.xe||"trang không ghi")}`,`Thử trước: ${esc(d.g.thu||"trang không ghi")}`,`Hợp: ${esc(thuong(d.g.hop))}.`,...luuY(d.g).map(esc)])}${nguon(d.g)}`).join("")]},
 anh:()=>["Ảnh để gửi",`<div id="khung">Đang chụp thành phố…</div><div class="mn" style="margin-top:14px"><button type="button" class="a" id="guian">Gửi cho bạn bè</button><a id="tai" download="di-lan-dau.jpg" hidden>Lưu ảnh</a></div>`],
 ky:()=>["Trước khi ký",gap([["Tổng tháng đầu?","<p>Hỏi trọn số tiền, kể cả phí gia nhập, làm thẻ, gửi xe.</p>"],["Nghỉ ngang thì hoàn sao?","<p>Xin chỉ đúng dòng ghi công thức hoàn tiền trong hợp đồng.</p>"],["Phòng đóng thì sao?","<p>Hỏi mình có được chọn hoàn tiền không, hay bị chuyển chỗ khác.</p>"],["Bảo lưu được không?","<p>Mấy lần, mỗi lần bao nhiêu ngày, mất phí bao nhiêu.</p>"],["Có tự gia hạn không?","<p>Có thì hỏi phải báo hủy trước mấy ngày.</p>"],["Luật nói gì?",'<p>Gói từ 3 tháng phải có hợp đồng giấy và mình được giữ một bản (<a href="https://vcc.gov.vn/default.aspx?do=detail&id=ad4a020b-da3f-4a5e-a03a-de46a5d2747c&page=news">Ủy ban Cạnh tranh Quốc gia</a>).</p><p>Dịch vụ dài hạn thì khách được dừng và chỉ trả phần đã dùng, trừ khi hai bên thỏa thuận khác (<a href="https://dantri.com.vn/kinh-doanh/phong-gym-dong-cua-khach-co-duoc-doi-lai-tien-goi-tap-20261019145752121.htm">Dân trí</a>).</p><p>Cần hỏi thì gọi <a href="tel:18006838">1800 6838</a>.</p>']],"ky")],
 dong:()=>["Phòng đã đóng",gap(DA_DONG.map(d=>[d[0]==="Citigym"?"Citigym, 3 chỗ":d[0],`<p>${d[1]} <a href="${d[2]}" target="_blank" rel="noopener">Nguồn</a></p>`]),"dg")],
 ve:()=>["Số liệu từ đâu",li([`Giá, địa chỉ, giờ mở lấy từ trang của chính phòng tập, tra ngày ${NGAY_TRA}. Giá có thể đổi, nên gọi trước khi đi.`,"Ảnh và video lấy thẳng từ YouTube, tên kênh ghi ngay dưới video. Chi nhánh chưa có video thì mượn chi nhánh gần nhất cùng hệ thống và ghi rõ. Phòng chưa có thì để trống.","Chỉ có phòng tìm được trang chính thức, chưa phải mọi phòng ở TP.HCM. Phòng chưa ghi giá thì không vào kết quả.","Xếp hạng: gần trước, rồi tới tiền. Đắt hơn 300.000đ mỗi tháng tính như xa thêm 1 km. Không phòng nào trả tiền để lên trên.","Cột sáng nằm gần đúng trên con đường của phòng. Khoảng cách tính theo đường chim bay. Bấm Chỉ đường để tới đúng số nhà.",'Đường, sông và hình dáng 13.000 căn nhà lấy từ <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a>, giấy phép ODbL. Chiều cao đa số nhà và các nhà còn lại là minh họa. Quận ghi theo tên cũ.',"Vị trí, chỗ đã lưu và số tiền anh chị nhập chỉ nằm trên máy, không gửi đi đâu."])],
 bao:d=>["Báo giá giúp",`<form id="fb"><label>Phòng nào<input id="b-ten" required maxlength="80" autocomplete="off" value="${esc(buoc==="cham"?"":d?.g.ten||"")}"></label><label>Mấy tháng<input id="b-thang" value="${buoc==="cham"?st.trath:""}" inputmode="numeric" maxlength="3" autocomplete="off"></label><label>Đã trả bao nhiêu<input id="b-tien" value="${buoc==="cham"?vnd(st.tra):""}" inputmode="numeric" maxlength="14" autocomplete="off"></label><button class="b1">Chép nội dung</button><p id="b-kq" role="status">Trang không lưu gì. Chép xong thì dán vào bình luận bài viết đã dẫn anh chị tới đây.</p><textarea id="b-out" rows="4" readonly hidden aria-label="Nội dung để chép"></textarea></form>`]
};
const bo=t=>t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d");
const dong=(d,g,n,ss)=>`<button type="button" ${ss?`data-lay="${d.i}"`:`data-xem="${d.i}"`} data-t="${esc(bo(d.g.ten+" "+d.c.slice(0,3).join(" ")))}"><span>${esc(d.g.ten)}<small>${esc(n||d.c[1]+", "+d.c[2])}</small></span><b>${g||(d.p==null?"Chưa rõ":vnd(d.p))}</b></button>`;
const oTim=ss=>`<input id="tk" type="search" placeholder="Tên phòng, đường hoặc quận" aria-label="Tên phòng, đường hoặc quận" autocomplete="off"><div class="dm" id="tkds">${[...DIEM].filter(d=>!ss||d.p!=null).sort((a,b)=>(a.p??1e12)-(b.p??1e12)).map(d=>dong(d,"","",ss)).join("")}</div><p id="tk0" hidden>Không thấy. Thử tên quận xem sao.</p>`;
const D=$("#d");function moTam(k){const[a,b]=TAM[k](st.xem);$("#d-h").textContent=a;$("#d-nd").innerHTML=b;D.scrollTop=0;if(!D.open){D.showModal();tp?.nghi(true)}}
D.addEventListener("close",()=>{D.querySelector("iframe")?.remove();tp?.nghi(false)});

document.addEventListener("click",e=>{
  if(document.body.classList.contains("phim"))return thoiPhim();if(e.target===D)return D.close();const b=e.target.closest("button");if(!b)return;const d=b.dataset;AM.not(d.toi||b.className.includes("cta")?880:560);
  if(d.chonss){st.o1=+d.chonss;return moTam("chonss")}if(d.lay){const k=+d.lay;if(st.ss[1-st.o1]===k)st.ss.reverse();else st.ss[st.o1]=k;D.close();return soSanh()}
  if(b.id==="am"){AM.doi();b.textContent=(AM.bat?"Tắt":"Bật")+" âm thanh";return}if(b.id==="ssluu"){st.ss=null;const a=[];LUU.diem().sort((x,y)=>LUU.ds.indexOf(LUU.khoa(y))-LUU.ds.indexOf(LUU.khoa(x))).forEach(x=>{if(x.p!=null&&a.length<2&&!a.some(y=>y.g===x.g))a.push(x)});st.ss=a.map(x=>x.i);D.close();return soSanh()}
  if(d.video){st.vi=+d.video;return moTam("video")}if(d.mo)return moTam(d.mo);if(b.id==="d-x")return D.close();
  if(D.open&&(d.toi||d.xem))D.close();if(d.toi||d.xem||d.q||d.kq)AM.vut();if(d.toi==="ss"&&buoc!=="kq")st.ss??=null;
  if(d.toi==="0")history.replaceState(null,"",location.pathname);
  if(d.toi)DI[d.toi]();else if(d.q)chonQ(d.q);else if(d.gio){st.gio=d.gio;giay()}else if(b.id==="nu"){st.nu=!st.nu;giay()}
  else if(d.kq){st.i=+d.kq;veKQ()}else if(d.xem)xemChiec(DIEM[+d.xem]);else if(b.id==="gan")dinhVi();else if(b.id==="gui")moAnh("kq");else if(b.id==="guiss")moAnh("ss");else if(b.id==="guicham")moAnh("cham");else if(b.id==="so"){st.ss=macDinhSS(st.xem);soSanh()}else if(b.id==="luu"){LUU.doi(st.xem);b.setAttribute("aria-pressed",LUU.co(st.xem));b.querySelector("span").textContent=LUU.co(st.xem)?"Đã lưu":"Lưu"}else if(d.th){st.th=+d.th;soSanh(true)}else if(d.trath){st.trath=+d.trath;document.querySelectorAll("[data-trath]").forEach(x=>x.setAttribute("aria-pressed",x===b))}else if(b.id==="cham")chamDiem();else if(d.troi){tp?.gio(d.troi);document.querySelectorAll("[data-troi]").forEach(x=>x.setAttribute("aria-pressed",x===b))}
  else if(b.id==="noi"){st.tien++;ketQua()}else if(b.id==="lai"){Object.assign(st,{q:"",o:null,tien:3,gio:"",nu:false,gps:false,kq:[]});history.replaceState(null,"",location.pathname);b1()}});
document.addEventListener("input",e=>{if(e.target.id==="tk"){const q=bo(e.target.value.trim());let n=0;document.querySelectorAll("#tkds button").forEach(x=>{const o=q.split(/\s+/).every(w=>x.dataset.t.includes(w));x.hidden=!o;n+=o});$("#tk0").hidden=n>0}
  if(e.target.id==="tra"){const v=e.target.value.replace(/\D/g,"").slice(0,9);st.tra=+v;e.target.value=v?(+v).toLocaleString("vi-VN"):"";nutCham()}
  if(e.target.id==="kt"){AM.not(400+e.target.value*70);st.tien=+e.target.value;keo()}});
document.addEventListener("submit",async e=>{e.preventDefault();const v=i=>$("#b-"+i).value.trim(),t=["Báo giá phòng gym: "+v("ten"),v("thang")&&`Gói: ${v("thang")} tháng`,v("tien")&&"Đã trả: "+v("tien")].filter(Boolean).join("\n");
  try{await navigator.clipboard.writeText(t);$("#b-kq").textContent="Đã chép. Giờ dán vào bình luận giúp em."}catch{const o=$("#b-out");o.hidden=false;o.value=t;o.focus();o.select();$("#b-kq").textContent="Nhấn giữ ô bên dưới để chép."}});

// Link chia sẻ mở thẳng kết quả
let hs=[""];try{hs=decodeURIComponent(location.hash.slice(1)).split("/")}catch{}const q0=hs[0];
const lk=hs[0]==="so"&&[hs[1],hs[2]].map(k=>DIEM.find(d=>d.p!=null&&LUU.khoa(d)===String(k).replace(/_/g," "))),sanSS=lk&&lk[0]&&lk[1]&&lk[0]!==lk[1];if(sanSS){st.ss=lk.map(d=>d.i);if([1,3,6,12].includes(+hs[3]))st.th=+hs[3]}
const san=QUAN[q0]&&TIEN[+hs[1]]&&GIO[hs[2]];
if(san)Object.assign(st,{q:q0,o:QUAN[q0],tien:+hs[1],gio:hs[2],nu:hs[3]==="1"});else if(!sanSS&&q0!=="phim")mo(false);
try{const M=await import("./tp.js");tp=await M.taoThanhPho($("#c"),DIEM);tp.moiKhung(()=>NH.ve());tp.khiCham(i=>{if(["bay","xem","mo","dat","cham"].includes(buoc))xemChiec(DIEM[i])})}catch(e){console.warn("Không mở được bản đồ 3D",e);$("#c").hidden=true}
window.__tp=tp;canh();if(tp&&buoc!=="mo")NH.lap();
if(san){tp?.den(1,.8);tp?.gio(st.gio);tp?.toi({x:st.o[0],z:st.o[1],d:9,az:1,el:.3},0);ketQua()}else if(sanSS){tp?.den(1,.8);soSanh()}else if(q0==="phim")phim();else if(buoc==="mo")mo(true);else DI[buoc]?.();
