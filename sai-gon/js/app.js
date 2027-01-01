import {CAUHINH,LOAI,KIEU,THU_TU,MA,DAU,LAN_DAU} from "./cauhinh.js";
import * as L from "./logic.js";
import * as K from "./kho.js";
import * as C from "./chung.js";
import {NUT,LOGO,TAB} from "./hinh.js";
import * as NHA from "./nha.js";
import * as N from "./nhanvat.js";
import * as T from "./taonv.js";
import {tem} from "./tem.js";
import * as DO from "./doan.js";
import * as GAP from "./gap.js";
import * as KEO from "./keo.js";
import * as NH from "./nhom.js";
import {taoChuot} from "./chuot.js";
import {canh} from "./canh.js";
import * as Y from "./goiy.js";
import {luc,phutVN,dungDau} from "./gio.js";
const $=(s,g=document)=>g.querySelector(s),$$=(s,g=document)=>[...g.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const tam=$("#tam"),dau=$("#dau"),rong=matchMedia("(min-width:900px)");
// ---- trạng thái chung
const S={vt:null,ct:L.cuoiTuan(new Date()),sl:{an:2,cafe:2,phim:2,choi:2,gym:1,hoc:1},loc:{},danhSach:false,hoi:{},keo:{dip:"ban",n:4,be:null,b:2e5,khu:"",...K.toi.dip},buoi:null,kieu:"",ba:null,map:null,dang:null,lan:0};
const ngayVN=n=>n.split("-").reverse().join("/");
const mien=u=>{try{return new URL(u).hostname.replace(/^www\./,"")}catch{return""}};
const an=u=>/^https?:\/\//.test(u||"")?u:"";
const giaCo=c=>{const g=K.gia(c);return g?.gia==null?null:g};
const p1=c=>{const g=giaCo(c);return g?L.donGia(g,S.ct):null};
const dangKe=c=>[c.d,c.q].filter(Boolean).join(", ");
// ---- mẩu giao diện
const donVi=c=>KIEU[c._kieu]?.gon||LOAI[c.l].gon,moTaGia=(c,g)=>g.mon?`Tính theo ${g.mon}`:KIEU[c._kieu]?.gia||LOAI[c.l].gia;
const so=(n,cls="")=>{const t=L.gon(n);return `<span class="so${t.length>5?" dai":""}${cls}">${t}</span>`};
function cuong(c){const g=giaCo(c);if(!g)return `<div class="cuong"><span class="chua">Chưa có giá</span></div>`;const p=p1(c);
  return `<div class="cuong">${g.tu&&p?`<small>từ</small>`:""}${p===0?`<span class="so dai">Miễn phí</span>`:so(p)}<small>${p===0?"vào cửa":esc(donVi(c))}${S.ct&&L.thieuCT(c.l,g)?", ngày thường":""}</small></div>`}
const dauMat=(c,hoi)=>{const k=K.diem(c.id);return k?`<i class="dongdau2" style="--k:${N.CHAM[k].mau}" role="img" aria-label="Bạn chấm: ${N.CHAM[k].ten}">${N.matCham(nv(),k)}</i>`:hoi?`<i class="dongdau2 hoi1">Chấm</i>`:""};
// Dòng cuối trên vé: khoảng cách hoặc nhãn, thêm phần trăm muốn đi lại khi đủ người chấm
const duoi=(c,d,to)=>{const t=C.so(c.id),x=[d!=null?`Cách ${L.km(d)}`:c.nhan?esc(c.nhan[0].toUpperCase()+c.nhan.slice(1)):"",!to&&L.soCham(t)>=L.DU?`<b>${L.diLai(t)}% sẽ quay lại</b>`:""].filter(Boolean);return x.length?`<em>${x.join(", ")}</em>`:""};
const moiNguoi=c=>{const t=C.so(c.id),n=L.soCham(t);if(!n)return"";const du=n>=L.DU;return`<h3>${du?`<span class="so">${L.diLai(t)}%</span> sẽ quay lại`:`${n} người đã chấm`}</h3><div class="thanh" role="img" aria-label="${[3,2,1].map(k=>`${N.CHAM[k].ten}: ${t[k-1]}`).join(", ")}">${[3,2,1].filter(k=>t[k-1]).map(k=>`<i style="flex:${t[k-1]};--k:${N.CHAM[k].mau}">${N.matCham(N.sach(null),k)}<b>${t[k-1]}</b></i>`).join("")}</div>${du?"":`<p class="nho">Đủ ${L.DU} người thì mới xếp hạng.</p>`}`};
function ve(c,{to=false,h="b",hoi=false}={}){const d=S.vt?L.xa(c,S.vt):null,dm=to?"":dauMat(c,hoi);
  return `<div class="ve${to?" vl":""}${giaCo(c)?"":" mo"}${dm?" codau":""}" style="--m:${LOAI[c.l].mau}">${to?`<div class="than">`:`<a class="than" href="#/cho/${c.id}">`}<${h}>${esc(c.t)}</${h}><span>${esc(dangKe(c))}</span>${duoi(c,d,to)}${dm}${to?"</div>":"</a>"}${cuong(c)}</div>`}
const gop=c=>`<button class="gop" data-ss="${c.id}" aria-pressed="${K.toi.ss.includes(c.id)}">So sánh<span class="an"> ${esc(c.t)}</span></button>`;
const hinh=c=>L.hinh(c,K.co(c.l)?.gia||[],S);
const theAnh=(a,alt,lazy)=>a.yt?`<img class="k${esc(a.yt[2])}" ${a.yt[3]!=null?`style="transform-origin:50% ${+a.yt[3]}%"`:""} src="https://i.ytimg.com/vi/${esc(a.yt[0])}/hq${+a.yt[1]}.jpg" alt="${alt}"${lazy} decoding="async">`:`<img src="anh/${esc(a.f)}" alt="${alt}" width="640" height="400"${lazy} decoding="async">`;
// Hình nhỏ trên thẻ: nói ngay đây là ảnh đúng chỗ, ảnh của chuỗi hay ảnh minh họa món
const hinhThe=c=>{const a=hinh(c);return a?theAnh(a,"",` loading="lazy"`)+`<small>${a.loai==="dung"?esc(a.yt?`Ảnh: ${a.au} trên YouTube`:`Ảnh: ${a.au}, ${a.lic}`):a.loai==="chuoi"?"Ảnh của chuỗi":"Ảnh minh họa"}</small>`:""};
const the=c=>{const a=hinhThe(c);return`<div class="the${a?" coanh":""}" data-id="${c.id}">${a?`<a class="am" href="#/cho/${c.id}" tabindex="-1" aria-hidden="true">${a}</a>`:""}${ve(c)}${gop(c)}</div>`};
function anh(c,to=true){const a=hinh(c);if(!a)return"";const o=a.loai==="dung"?c.t:a.loai==="chuoi"?"Một nơi khác của "+(c.nhom||c.t):"Ảnh minh họa "+(c.nhan||"cà phê");
  return `<figure class="anhlon">${theAnh(a,esc(o),"")}${to?`<a href="${a.yt?`https://www.youtube.com/watch?v=${esc(a.yt[0])}`:esc(an(a.trang))}" target="_blank" rel="noopener">${esc(L.loiAnh(a))}</a>`:a.loai==="dung"?"":`<small>${a.loai==="chuoi"?"Ảnh của chuỗi":"Ảnh minh họa"}</small>`}</figure>`}
let hen;function bao(t,nut,viec,lau){const b=$("#bao");b.innerHTML=esc(t)+(nut?`<button>${esc(nut)}</button>`:"");if(nut)b.lastChild.onclick=()=>{b.className="";viec()};b.className="hien";clearTimeout(hen);hen=setTimeout(()=>b.className="",lau||(nut?6000:2800))}
// Điện thoại: tên màn hình nằm trên đầu. Máy tính: đầu trang là thanh menu, tên màn hình nằm trong khung bên trái.
const MENU=[["","Trang chủ",TAB.nha],["bando","Bản đồ giá",TAB.ban,"Bản đồ"],["so","So sánh",TAB.so],["chon","Chọn giúp tôi",TAB.chon,"Chọn giúp"],["toi","Của tôi","mat"]];
const nv=()=>N.sach(K.toi.nv),mat=()=>N.banThan({...nv(),ban:0},"50 20 300 330");
const nutToi=()=>`<a class="tron mat" data-den href="#/${K.toi.nv?"toi":"nhanvat"}" aria-label="${K.toi.nv?"Của tôi":"Tạo nhân vật của bạn"}">${mat()}</a>`;
const dem=()=>N.demDi(K.toi.di,DAU);
const muc=c=>giaCo(c)?L.mucGia(c,K.co(c.l).cho.filter(x=>x._kieu===c._kieu),K.co(c.l).gia,S.ct):"";
const NOI={phi:"Miễn phí!",re:"Giá tốt!",dat:"Hơi cao"};
// Nhân vật đứng trên bản đồ: ở trang chủ, ở chỗ của bạn, hoặc chạy tới chỗ đang xem
const dungO=(m,v,noi,lech,mat)=>m.nv(N.nguoiXe({...nv(),...mat}),v,noi||"",()=>location.hash="#/nhanvat",lech);
const nutTim=`<a class="tron" href="#/tim" aria-label="Tìm tên chỗ hoặc đường">${NUT.tim}</a>`,hieu=`<a class="hieu" href="#/">${LOGO}<span>Đi Lần Đầu</span></a>`;
const daCai=()=>matchMedia("(display-mode:standalone)").matches||navigator.standalone;
const dang=k=>S.dang===k?' aria-current="page"':"";
function dauTrang(t,phu,lui="#/"){S.td=t?`<div class="tieude"><a class="tron" href="${lui}" aria-label="Quay lại" data-lui>${NUT.lui}</a><h1${t.length>12?' class="dai"':""}>${esc(t)}${phu?`<small>${esc(phu)}</small>`:""}</h1></div>`:"";
  dau.innerHTML=rong.matches?`${hieu}<nav aria-label="Menu chính">${MENU.map(([k,a])=>`<a href="#/${k}"${dang(k)}>${a}</a>`).join("")}</nav>${nutTim}${nutToi()}`:t?S.td+nutTim+nutToi():hieu+nutTim+nutToi();
  $("#tab").innerHTML=MENU.map(([k,a,h,b])=>`<a href="#/${k}"${dang(k)}${h==="mat"?` class="mat"`:""}>${h==="mat"?mat():h}${b||a}</a>`).join("")}
// Khung và nội dung đổi cùng lúc, để mạng chậm không thấy nội dung cũ trong khung mới
function tamHien(html,kieu=""){S.daVe=S.lan;document.body.className=S.lop;dau.classList.toggle("dacdau",S.dang!=="");dau.classList.remove("cuon");tam.onclick=null;tam.className=kieu;tam.innerHTML=(rong.matches&&S.td||"")+html;tam.scrollTop=0}
const chan=()=>{if(S.dang==="")return innerHeight*(rong.matches?.05:.5);if(rong.matches)return 0;if(S.dang==="cho")return innerHeight*.68;const h=tam.getBoundingClientRect();return Math.max(0,Math.min(innerHeight*.72,innerHeight-h.top))};
const mapLam=f=>{if(S.map){S.map.le({top:rong.matches?30:S.dang==="cho"?178:66,bottom:chan()+10,left:S.dang===""&&rong.matches?innerWidth*.42:0,right:0});S.map.song(true);f(S.map)}else S.cho=f};
const veDen=()=>{if(!S.map)return;S.map.di(S.daDi||[])};
async function napDaDi(){S.daDi=(await Promise.all(K.toi.di.map(x=>K.cho(x.id).catch(()=>null)))).filter(Boolean);veDen()}
// ---- màn hình
const M={};
M[""]=async()=>{const t=await K.tt(),lan=S.lan,cu=S.cuonNha;dauTrang();const cg=Object.values(t.loai).reduce((a,b)=>a+b.coGia,0);
  tamHien(KEO.hero(S.keo,K.toi.nv,[...t.quan].sort((a,b)=>a.localeCompare(b,"vi",{numeric:true})),NH.canHoi(),K.toi.rap.length&&{n:K.toi.rap.length,h:duongKeo(K.toi.rap.map(id=>({id})))})+NHA.html(t,cg,buoi()),"tn");NHA.song(tam,S,{cai,napKeo,hinhThe,giaCo,p1,goiY:goiNha}).then(()=>{if(cu&&S.lan===lan)tam.scrollTop=cu});napKeo().catch(()=>{});
  // Máy tính: thành phố 3D thật đứng sau nhóm bạn, kèm lối vào bản đồ giá
  if(rong.matches&&!$(".canh3d",tam)){const k=$(".kdau",tam);if(k){k.insertAdjacentHTML("beforeend",`<a class="loiban" href="#/bando"><b>${cg.toLocaleString("de-DE")} chỗ có giá</b><span>Mở bản đồ</span></a>`);canh(k,{giam:matchMedia("(prefers-reduced-motion:reduce)").matches,nhan:async q=>{const j=await K.nap(q.l),c=j.theo.get(q.id),p=c&&p1(c);return p==null?null:{gia:p===0?"0đ":L.gon(p),ten:esc(c.t),mau:LOAI[q.l].mau}}}).catch(()=>{})}}};
// ---- lên kèo
const napKeo=()=>Promise.all(["an","cafe","choi","phim"].map(K.nap)).then(([an,cafe,choi,phim])=>({an,cafe,choi,phim}));
const giaKeo=J=>({an:J.an.gia,cafe:J.cafe.gia,choi:J.choi.gia,phim:J.phim.gia});
const buoi=()=>S.buoi||Y.buoiNay(phutVN());
// Điều kiện chung cho mọi gợi ý: quanh đâu, bao nhiêu tiền, gu nào, vừa hiện chỗ nào, chê chỗ nào
function dieuKien(J){const q=S.keo.khu,ds=J.an.cho.filter(c=>c.q===q),nho=J.an.nho||(J.an.nho=L.quanNho(J.an.cho,J.an.gia));
  return{b:S.keo.b,ct:S.ct,dip:S.keo.dip,nhom:nb(),o:q==="gan"?S.vt:ds.length?{x:ds.reduce((a,c)=>a+c.x,0)/ds.length,y:ds.reduce((a,c)=>a+c.y,0)/ds.length}:null,buoi:buoi(),kieu:S.kieu,gu:K.toi.gu,cu:new Set(K.toi.cu),bo:new Set(K.toi.di.filter(x=>x.cham===1).map(x=>x.id)),hop:new Set([...nho,...J.choi.cho.filter(c=>S.anh?.[c.id])].map(c=>c.id||c))}}
const nb=()=>({n:S.keo.n,be:S.keo.be});
async function ghepBa(){const J=await napKeo();await S.hoiAnh;S.ba=Y.baKeo(J,dieuKien(J));K.nhoCu(S.ba.flatMap(x=>x.k.map(c=>c.id)));C.dem("keo")}
async function goiNha(viec){const J=await napKeo();await S.hoiAnh;const o=dieuKien(J),n=S.buoi?undefined:phutVN(),ds=Y.goiY(J,viec,{...o,b:Infinity,o:S.vt,phut:n>=22*60||n<5*60?undefined:n,loc:c=>!!hinh(c)});K.nhoCu(ds.map(c=>c.id));return ds}
const thich=c=>K.toi.gu[Y.nhomCua(c)]||0,guCua=(id,d)=>K.cho(id).then(c=>c&&K.guThem(Y.nhomCua(c),d)).catch(()=>{});
const duongKeo=k=>`#/keo/${k.map(c=>c.id).join("-")}/${S.keo.n}${S.keo.be==null?"":"b"+S.keo.be}/${S.keo.b}`;
async function lenKeo(nut){if(nut)nut.disabled=true;try{await ghepBa();if(S.dang==="bakeo")await di();else location.hash="#/bakeo"}catch{bao("Chưa tải được dữ liệu. Kiểm tra mạng rồi thử lại.")}finally{if(nut)nut.disabled=false}}
M.bakeo=async()=>{const lan=S.lan,J=await napKeo();if(!S.ba)await ghepBa();await S.hoiAnh;if(S.lan!==lan)return;const b=buoi(),mai=Y.daQua(b,phutVN());S.lop="trangkeo trangba";dauTrang(`${Y.BUOI[b].ten} ${mai?"mai":"nay"}`,"","#/");S.td="";
  tamHien(KEO.baKeo(S.ba,giaKeo(J),{ct:S.ct,hinh:hinhThe,buoi:b,kieu:S.kieu,mai,duong:duongKeo,nb:nb(),dip:S.keo.dip}),"keo ba")};
// Mở link người khác gửi: lấy số người và số tiền trong link, dịp đi đổi theo cho khớp
function theoLink(d){const k=S.keo;k.n=d.n;k.be=d.be;if(d.b)k.b=d.b;if(d.be!=null)k.dip="nha";else if(k.dip==="nha"||k.dip==="mot"&&d.n>1||k.dip==="doi"&&d.n!==2||d.n===1)k.dip=d.n===1?"mot":d.n===2?"doi":"ban"}
M.keo=async(ids,n,b,r)=>{const d=L.docKeo(ids,n,b);if(!d)return khongCo();const lan=S.lan,J=await napKeo();await S.hoiAnh;const k=d.id.map(id=>J[DAU[id[0]]].theo.get(id));if(k.some(c=>!c||p1(c)==null))return khongCo();if(S.lan!==lan)return;
  S.kq=k;if(C.co&&NH.laPhong(r))return phong(k,J,d,ids,r);
  theoLink(d);K.rapDat(d.id);S.lop="trangkeo";dauTrang("Chuyến đi","","#/bakeo");S.td="";document.title=`Chuyến đi: ${k.map(c=>c.t).join(", ")}`;const tha=S.tha;S.tha=null;
  tamHien(KEO.man(k,giaKeo(J),{nb:nb(),b:d.b,ct:S.ct,hinh:hinhThe,tha}),"keo")};
// ---- bình chọn nhóm
async function phong(k,J,d,ids,r){const lan=S.lan,n=Math.max(2,d.n),gia=giaKeo(J),dongCua=()=>S.lan!==lan;let ds=null,cu,hen,doiY=false,luc=Date.now(),gap=S.tuBau===r;S.tuBau=null;
  if(!NH.daVao(r)){NH.vao(r,ids,n);C.dem("mokeo")}
  S.lop="trangkeo trangbau";dauTrang("Cả nhóm cùng chọn","","#/");S.td="";document.title=`Đi không? ${k.map(c=>c.t).join(", ")}`;
  tamHien(KEO.phong(k,gia,{ct:S.ct,hinh:hinhThe,nb:d}),"keo bau");const o=$("#knhom",tam);
  const ve=loi=>{const s=JSON.stringify([ds,doiY,!!loi,K.toi.nv]);if(s===cu)return;cu=s;const giu=o.contains(document.activeElement);o.innerHTML=KEO.phieu(ds,n,{doiY,loi,duong:L.chiDuongKeo(k),ids});if(giu)(o.querySelector("[aria-pressed=true]")||o.querySelector("button,a"))?.focus({preventScroll:true})};
  const nap=async()=>{clearTimeout(hen);try{const x=await NH.xem(r,ids);if(dongCua())return;ds=x;ve()}catch{if(dongCua())return;if(!ds)ve(true)}hen=setTimeout(lap,Date.now()-luc<3e5?8000:30000)};
  const lap=()=>{if(dongCua())return;document.hidden?hen=setTimeout(lap,3000):nap()};
  S.bau=async v=>{const b=$$("[data-bau]",o);b.forEach(x=>x.disabled=true);clearTimeout(hen);luc=Date.now();try{const x=await NH.bau(r,ids,v,K.toi.nv);if(dongCua())return;ds=x;doiY=false;cu=null;v>1?NH.hen(ids):NH.boHen(ids);ve();hen=setTimeout(lap,8000)}catch(e){if(dongCua())return;b.forEach(x=>x.disabled=false);bao(e.ma===409?"Nhóm này đã đủ 20 người":e.ma===429?"Bấm hơi nhanh, chờ một phút rồi thử lại":"Chưa gửi được. Kiểm tra mạng rồi bấm lại.");hen=setTimeout(lap,8000);if(!ds)ve(true)}};
  S.doiY=()=>{doiY=true;ve();$("[data-bau]",o)?.focus({preventScroll:true})};S.napPhieu=nap;
  if(gap)await S.bau(3);else{await nap();const m=ds?.find(x=>x[2]);if(m&&m[1]!==NH.goiNv(NH.dang(K.toi.nv))&&!dongCua())S.bau(m[0])}} // đổi dáng nhân vật thì mặt trong phòng đổi theo
// ---- đi về: hỏi giá cả ba chỗ một lần
M.dive=async ids=>{const d=L.docKeo(ids);if(!d)return khongCo();const lan=S.lan,J=await napKeo();const k=d.id.map(id=>J[DAU[id[0]]].theo.get(id));if(S.lan!==lan)return;if(k.some(c=>!c||!giaCo(c)))return khongCo();
  const xong0=NH.daXong(ids),h=k.map(c=>{const x=K.daDi(c.id);return x?.keo===ids?{gia:x.gia,cham:x.cham}:xong0?{bo:1}:{}}),truoc=dem(),du=()=>h.every(x=>x.gia||x.bo);let qua=null,moi=false;
  S.lop="trangkeo trangve";dauTrang("Đi về rồi","","#/");S.td="";document.title="Giá đúng không? Đi Lần Đầu";
  const ve=()=>{const y=tam.scrollTop;tamHien(KEO.dive(k,giaKeo(J),h,{nv:nv(),qua,bat:C.bat(),co:C.co,moi}),"keo bau ve3");tam.scrollTop=y;moi=false};
  const luu=(i,them)=>{const id=k[i].id;if(!K.co2("di",id))K.doi("di",id,{ngay:new Date().toLocaleDateString("sv")});K.ghiDi(id,{...them,keo:ids});C.gui(id,K.daDi(id))};
  const chot=async()=>{if(!du()||NH.daXong(ids))return;NH.xongHen(ids);moi=true;if(h.some(x=>x.gia))C.dem("dive");const s=dem(),x=N.QUA.findIndex(([a,b])=>!N.daMo(a,b,truoc)&&N.daMo(a,b,s)&&a==="mu"&&b===10),y=x<0?N.QUA.findIndex(([a,b])=>!N.daMo(a,b,truoc)&&N.daMo(a,b,s)):x;if(y>=0)qua=[...N.QUA[y],y];await napDaDi().catch(()=>{})};
  S.dive=async d=>{const i=+(d.o??d.dbo??d.dsua);if(d.dgia){h[i]={...h[i],gia:d.dgia,bo:0};luu(i,{gia:d.dgia,luc:giaCo(k[i]).gia})}else if(d.dcham){h[i].cham=+d.dcham;luu(i,{cham:+d.dcham})}else if(d.dbo)h[i]={bo:1};else h[i]={cham:h[i].cham};
    await chot();if(S.lan!==lan)return;ve();const o=$$(".kho",tam)[i];(d.dcham?o.querySelector("[aria-pressed=true]"):o.querySelector("button"))?.focus({preventScroll:true})};
  ve()};
const moiNhom=(k,h,nbl=L.docKeo(h.split("/")[1],h.split("/")[2])||{})=>guiDi("Đi Lần Đầu",`Mời bạn đi cùng: ${k.map(c=>c.t).join(", ")}. ${nbl.be==null?"Mỗi người":"Cả nhà"} khoảng ${L.tien(k.reduce((a,c)=>a+L.giaNhom(giaCo(c),S.ct,nbl),0))}. Bạn đi được không?`,h);
// ---- sửa kèo: đổi, bỏ, thêm từng chặng. Không có nút nào bốc mù
async function suaKeo(k,tha){S.tha=tha;history.replaceState(null,"",duongKeo(k));const y=tam.scrollTop;await di();tam.scrollTop=y}
const bang=$("#bang");
async function moBang(i){const J=await napKeo(),k=S.kq,them=i>=k.length,ke=[k[i-1],k[i+1]].filter(Boolean),gia=giaKeo(J);let l=them?(k.some(c=>c.l==="an")?k.some(c=>c.l==="cafe")?"choi":"cafe":"an"):k[i].l,tim="",cu=new Set(K.toi.cu),hen;
  const loc=()=>{const o=dieuKien(J);return Y.thayThe(J,k,i,l,{...o,cu,n:8})},kieu={ct:S.ct,nb:nb(),hinh:hinhThe,ke,thich:c=>thich(c)>=2};
  const ve=()=>{const ds=loc();ds.forEach(c=>cu.add(c.id));bang.innerHTML=KEO.bangChon(ds,gia,{...kieu,l,them,tim:""})};ve();bang.showModal();document.body.classList.add("cobang");
  bang.onclick=async e=>{if(e.target===bang)return bang.close();const n=e.target.closest("button");if(!n)return;const d=n.dataset;e.stopPropagation();
    if("dongbang" in d)bang.close();else if(d.bl){l=d.bl;ve();$(`[data-bl="${l}"]`,bang).focus()}else if("bkhac" in d){ve();$("[data-bkhac]",bang).focus()}
    else if("bando2" in d){S.rapI=i;bang.close();location.hash="#/"+l}
    else if(d.bchon){const c=J[DAU[d.bchon[0]]].theo.get(d.bchon),m=[...k];m[i]=c;if(!them)K.guThem(Y.nhomCua(k[i]),-.5);K.guThem(Y.nhomCua(c),1);bang.close();await suaKeo(m,i);$(`[data-doive="${i}"]`,tam)?.focus({preventScroll:true})}};
  bang.oninput=e=>{clearTimeout(hen);hen=setTimeout(()=>{const t=e.target.value.trim(),co=new Set(k.map(c=>c.id));if(!t)return ve();const ds=Object.values(J).flatMap(j=>L.tim(j.cho.filter(c=>giaCo(c)&&!co.has(c.id)),t)).sort((a,b)=>ke.length?L.xa(a,ke[0])-L.xa(b,ke[0]):0).slice(0,12);$("#kbds",bang).innerHTML=ds.length?KEO.theChon(ds,gia,kieu):`<p class="nho">Chưa thấy chỗ nào có giá khớp tên này.</p>`;$$("[data-bl]",bang).forEach(b=>b.setAttribute("aria-pressed","false"))},180)}}
bang.addEventListener("close",()=>{document.body.classList.remove("cobang");bang.innerHTML=""});
// Từ trang của bất kỳ chỗ nào: cho vào kèo đang ráp, rồi đi tiếp tùy ý
async function vaoKeo(id){const ds=[...K.toi.rap];if(ds.includes(id))return location.hash=duongKeo(ds.map(id=>({id})));const i=S.rapI;S.rapI=null;guCua(id,1);
  if(i!=null&&i<L.KEO_MAX&&ds.length){ds[i]=id;K.rapDat(ds.filter(Boolean));S.tha=i;return location.hash=duongKeo(K.toi.rap.map(id=>({id})))}
  if(ds.length>=L.KEO_MAX)return bao(`Chuyến đi đã đủ ${L.KEO_MAX} chỗ`,"Mở chuyến đi",()=>location.hash=duongKeo(ds.map(id=>({id}))));
  ds.push(id);K.rapDat(ds);S.veLai?.();bao(ds.length>1?`Chuyến đi có ${ds.length} chỗ`:"Đã thêm vào chuyến đi","Mở chuyến đi",()=>location.hash=duongKeo(ds.map(id=>({id}))),7000)}
// Đổi dịp, số người, số bé hoặc số tiền: vẽ lại đúng phần đó, giữ con trỏ ở nút vừa bấm, và nhớ trên máy cho lần sau
function datKeo(d){const k=S.keo,b0=$(".kban",tam),cu=b0.children.length;
  if(d.dip){if(k.dip!==d.dip){const v=Y.DIP[d.dip];Object.assign(k,{dip:d.dip,n:v.n,be:v.be,b:v.b});if(d.dip==="khach"&&S.kieu==="phim")S.kieu=""}$$("[data-dip]",tam).forEach(x=>x.setAttribute("aria-pressed",x.dataset.dip===k.dip))}
  else if(d.kn)k.n=Math.max(k.dip==="nha"?1:2,Math.min(KEO.DONG,k.n+ +d.kn));else if(d.kbe)k.be=Math.max(0,Math.min(KEO.BE,k.be+ +d.kbe));else k.b=+d.kb;
  K.dipDat(k);
  if(d.kb)return $$("[data-kb]",tam).forEach(x=>x.setAttribute("aria-pressed",+x.dataset.kb===k.b));
  const quans=$$("[data-khu] option",tam).slice(2).map(o=>o.value);$("#khang",tam).innerHTML=KEO.hang(k,quans);$("#ktien",tam).innerHTML=KEO.tien(k);b0.className=KEO.lopNhom(k);b0.innerHTML=KEO.nhom(k,K.toi.nv);if(b0.children.length>cu)b0.lastChild.classList.add("nhay2");
  const[t,v]=d.kn?["kn",d.kn]:["kbe",d.kbe];if(!d.dip)($(`[data-${t}="${v}"]:not(:disabled)`,tam)||$(`[data-${t}="${-v}"]`,tam))?.focus({preventScroll:true});else if(S.goiLai)S.goiLai()}
tam.addEventListener("scroll",()=>{if(S.dang==="cho")return dau.classList.toggle("cuon",tam.scrollTop>innerHeight*.32-64);if(S.dang!=="")return;S.cuonNha=tam.scrollTop;dau.classList.toggle("dacdau",tam.scrollTop>40)},{passive:true});
// Điện thoại: vuốt tấm trắng lên là ra danh sách, đang ở đầu danh sách mà vuốt xuống là về bản đồ
let vuot=null;tam.addEventListener("touchstart",e=>{const t=e.touches[0];vuot=LOAI[S.dang]&&!rong.matches&&e.touches.length===1?{x:t.clientX,y:t.clientY,dau:tam.scrollTop<=48}:null},{passive:true});
tam.addEventListener("touchend",e=>{if(!vuot)return;const t=e.changedTouches[0],dx=t.clientX-vuot.x,dy=t.clientY-vuot.y,v=vuot;vuot=null;if(Math.abs(dy)<Math.abs(dx)*1.5)return;if(!S.danhSach&&dy<-45||S.danhSach&&v.dau&&dy>80){S.danhSach=!S.danhSach;S.veLai?.()}},{passive:true});
let hoiCai;addEventListener("beforeinstallprompt",e=>{e.preventDefault();hoiCai=e});
function cai(){if(hoiCai){hoiCai.prompt();hoiCai=null;return}bao(/iphone|ipad/i.test(navigator.userAgent)?"Bấm nút Chia sẻ của Safari, rồi chọn Thêm vào MH chính":rong.matches?"Mở trang này trên điện thoại, vào menu trình duyệt, chọn Thêm vào màn hình chính":"Mở menu của trình duyệt, chọn Thêm vào màn hình chính",null,null,6000)}
async function manLoai(l){const j=await K.nap(l),o=S.loc[l]||(S.loc[l]={coGia:true}),cf=LOAI[l];
  const nh=[...new Set(j.cho.map(c=>c.nhan).filter(Boolean))],dem={};j.cho.forEach(c=>{if(c.nhan)dem[c.nhan]=(dem[c.nhan]||0)+(o.coGia?!!giaCo(c):1)});nh.sort((a,b)=>dem[b]-dem[a]);
  const coGia=j.cho.filter(c=>giaCo(c)).length;
  dauTrang(cf.ten,rong.matches?`${j.cho.length.toLocaleString("de-DE")} ${cf.dem}, ${coGia} chỗ đã có giá`:`${coGia} chỗ có giá`);
  const nho=l==="an"?j.nho||(j.nho=L.quanNho(j.cho,j.gia)):null;
  const ve1=()=>{const ds=L.loc(j.cho,j.gia,{...o,vt:S.vt,diem:C.so,truoc:l==="choi"&&S.anh?new Set(j.cho.filter(c=>S.anh[c.id])):nho});S.ds=ds;const n=o.n||24;
    const chip=(k,t,v,ic="")=>`<button class="chip" data-chip="${k}"${v!==undefined?` data-v="${esc(v)}"`:""} aria-pressed="${v!==undefined?o[k]===v:!!(k==="gan"?S.vt&&!o.xep:k==="re"||k==="diem"?o.xep===k:o[k])}">${ic}${esc(t)}</button>`;
    const giu=$(".loc")?.scrollLeft||0;
    tamHien(`<div class="loc" role="group" aria-label="Lọc">${rong.matches?"":`<button class="chip" data-xem>${S.danhSach?TAB.ban:NUT.ds}${S.danhSach?"Bản đồ":"Danh sách"}</button>`}${chip("gan","Gần tôi",undefined,NUT.gan)}${nho?chip("nho","Quán nhỏ"):""}${chip("re","Rẻ trước")}${o.xep==="diem"||j.cho.filter(c=>L.soCham(C.so(c.id))>=L.DU).length>=3?chip("diem","Đánh giá cao"):""}${chip("coGia","Đã có giá")}${l==="an"?Object.entries(KIEU).map(([k,v])=>chip("kieu",v.ten,k)).join(""):""}${l==="hoc"||l==="choi"||l==="an"&&(o.kieu||o.nho||!o.coGia)?nh.filter(x=>dem[x]&&(!o.nho||x===o.nhan||j.cho.filter(c=>c.nhan===x&&nho.has(c)).length>4)&&(!o.kieu||j.cho.some(c=>c.nhan===x&&c._kieu===o.kieu))).map(x=>chip("nhan",x[0].toUpperCase()+x.slice(1),x)).join(""):""}</div>
    <h2 class="an">${ds.length} kết quả</h2>${ds.length?`<div class="${S.danhSach&&!rong.matches?"ds":"ray"}">${ds.slice(0,n).map(the).join("")}${ds.length>n?`<button class="nut the" data-them>Xem thêm, còn ${(ds.length-n).toLocaleString("de-DE")}</button>`:""}</div>`:`<div class="trong"><p>Chưa có chỗ nào đủ các điều kiện này.</p><button class="nut" data-bo>Bỏ hết điều kiện</button></div>`}
    <div class="hang2 dinh">${nutSo(l)}<a class="nut chinh" href="#/chon/${l}">Chọn giúp tôi</a></div>`,(S.danhSach&&!rong.matches?"dac day":"dac"));
    $(".loc").scrollLeft=giu;theo(ds)};
  S.veLai=ve1;ve1();
  mapLam(m=>{m.loai(l,j.cho,c=>giaCo(c)?(p1(c)===0?"0đ":L.gon(p1(c))):"");m.chon(null);dungO(m,S.vt);m.vua(gan(S.ds),{sat:1})});
}
// Khung nhìn: quanh người dùng, hoặc quanh trung tâm nơi dày chỗ nhất
const gan=ds=>{const o=S.vt||{x:106.695,y:10.782},g=ds.map(c=>[L.xa(c,o),c]).sort((a,b)=>a[0]-b[0]);return g.slice(0,Math.max(4,Math.min(40,g.filter(x=>x[0]<(S.vt?3:4)).length))).map(x=>x[1])};
const nutSo=l=>{const n=K.toi.ss.filter(i=>i[0]===({an:"a",cafe:"c",phim:"p",choi:"v",gym:"g",hoc:"h"})[l]).length;return `<button class="nut" data-so="${l}">${n===2?"So 2 chỗ này":n===1?"So với chỗ khác":"So sánh"}</button>`};
// Kéo dải vé thì bản đồ sáng theo
function theo(ds){const r=$(".ray");if(!r||rong.matches)return;let t,dau1=true;r.addEventListener("scroll",()=>{clearTimeout(t);t=setTimeout(()=>{const i=Math.round(r.scrollLeft/(r.firstElementChild.offsetWidth+10)),c=ds[i];if(!c||(dau1&&i===0))return;dau1=false;S.map?.chon(c);S.map?.toi(c,{zoom:14.6})},160)},{passive:true})}
// Chấm điểm: chạm một mặt, rồi trả lời giá có đúng không. Xong thì gọn lại một dòng.
const GIADUNG={d:"Giá đúng",c:"Giá thật cao hơn",t:"Giá thật thấp hơn"};
function chamDiem(c,g){const x=K.daDi(c.id);if(!x)return"";const k=K.diem(c.id),p=p1(c),hoiGia=g&&p!=null&&c.l!=="hoc"&&c.l!=="gym",gx=GIADUNG[x.gia]&&x.luc===p?x.gia:"";
  if(k&&(gx||!hoiGia)&&S.sua!==c.id)return`<div class="cham xong" style="--k:${N.CHAM[k].mau}">${N.matCham(nv(),k)}<p><b>${N.CHAM[k].ten}</b>${gx?`<span>${GIADUNG[gx]}</span>`:""}</p><button data-sua="${c.id}">Chấm lại</button></div>`;
  return`<section class="cham" aria-label="Chấm điểm"><h3>Bạn thấy sao?</h3><div class="mats">${[3,2,1].map(i=>`<button data-cham="${i}" data-id="${c.id}" aria-pressed="${k===i}" style="--k:${N.CHAM[i].mau}">${N.matCham(nv(),i)}<b>${N.CHAM[i].ten}</b></button>`).join("")}</div>
  ${k&&hoiGia?`<h3 id="hoigia">${p===0?"Có đúng là miễn phí?":`Có đúng ${L.tien(p)} ${esc(donVi(c))}?`}</h3><div class="chon">${(p===0?[["d","Đúng"],["c","Có thu tiền"]]:[["d","Đúng"],["c","Cao hơn"],["t","Thấp hơn"]]).map(([v,t])=>`<button data-giadung="${v}" data-id="${c.id}" aria-pressed="${gx===v}">${t}</button>`).join("")}</div>`:""}${C.co?`<p class="nho">${C.bat()?"Cộng vào điểm chung, không kèm tên.":"Chỉ lưu trên máy này."} <button data-gop>${C.bat()?"Đừng cộng":"Cộng vào điểm chung"}</button></p>`:""}</section>`}
// Ba điều cần biết ngay: giờ này có mở không, giá đọc ngày nào, lấy từ đâu
const tinNhanh=(c,g)=>{const t=luc(c.mo,phutVN()),x=[t?`<span class="${t.mo?t.sat?"sat":"mo":"dong"}" title="Theo giờ mở cửa ngày thường: ${esc(c.mo)}">${t.chu}</span>`:"",g&&g.tin!=="cong"&&g.ngay?`<button data-nguon>${g.tin==="chinh"?"Giá từ trang chính thức":"Giá từ trang bên thứ ba"}, ${ngayVN(g.ngay)}</button>`:""].join("");return x?`<div class="tinnhanh">${x}</div>`:""};
// Giá này đứng đâu trong các chỗ cùng món, cùng loại
function thuocGia(c,g){const p=p1(c),j=K.co(c.l);if(!j||!p||c.l==="hoc")return"";const loc=f=>j.cho.filter(f).map(p1).filter(x=>x>0),mon=c.l==="an"&&c._kieu==="mon"&&c.nhan;let ten=LOAI[c.l].dem,ds=mon?loc(x=>x.nhan===c.nhan&&x._kieu===c._kieu):[],t=dungDau(p,ds);if(t)ten=`${LOAI[c.l].dem} ${c.nhan}`;else{t=dungDau(p,loc(x=>x._kieu===c._kieu));if(c.l==="an")ten=c._kieu==="buf"?"chỗ buffet":"quán bình dân"}
  if(!t)return"";const nang=Math.max(...t.cot),tu=g.tu?" Chỗ này mới biết mức thấp nhất.":"";
  return`<section class="thuoc" style="--m:${LOAI[c.l].mau}"><h3>${Math.abs(t.dat-t.re)<20?"Ngang giá số đông":t.dat>t.re?`Rẻ hơn ${t.dat}% ${esc(ten)}`:`Đắt hơn ${t.re}% ${esc(ten)}`}</h3><div class="cotgia" role="img" aria-label="Từ ${L.tien(t.a)} tới ${L.tien(t.b)}, chỗ này ${L.tien(p)}">${t.cot.map((n,i)=>`<i class="${i===t.o?"day":""}" style="--h:${n?Math.max(9,Math.round(100*Math.sqrt(n/nang))):3}%;--i:${i}">${i===t.o?N.matCham(nv(),t.dat>=t.re?3:2):""}</i>`).join("")}</div><p><span>${L.gon(t.a)}</span><span>${L.gon(t.b)}${Math.max(...ds,p)>t.b?" trở lên":""}</span></p><p class="nho">So với ${t.so} ${esc(ten)} đã có giá.${tu}</p></section>`}
// Ba chỗ cùng loại gần nhất, khác tên, có giá
function ganDo(c){const j=K.co(c.l);if(!j)return"";const cu=new Set([c.nhom||c.t]),o=[];for(const[d,x]of j.cho.filter(x=>x!==c&&giaCo(x)&&(!c._kieu||x._kieu===c._kieu)).map(x=>[L.xa(c,x),x]).sort((a,b)=>a[0]-b[0])){const k=x.nhom||x.t;if(cu.has(k))continue;if(d>6||o.length===4)break;cu.add(k);o.push([d,x])}
  return o.length>1?`<section class="gando"><h3>Gần đó còn</h3><div class="thay">${o.slice(0,o.length&~1).map(([d,x],i)=>{const h=hinhThe(x),p=p1(x);return`<a href="#/cho/${x.id}" data-id="${x.id}" style="--m:${LOAI[x.l].mau};--i:${i}">${h||`<span class="khonganh" aria-hidden="true">${tem(x.l)}</span>`}<em>${p===0?"Miễn phí":L.gon(p)}</em><b>${esc(x.t)}</b><u>Cách ${L.km(d)}</u></a>`}).join("")}</div></section>`:""}
M.cho=async id=>{const c=await K.cho(id);if(!c)return khongCo();if(S.daXem!==id){S.daXem=id;K.guThem(Y.nhomCua(c),.25)}const g=giaCo(c),cf=LOAI[c.l],w=an(c.w);let veLai;
  dauTrang(cf.ten,"","#/"+c.l);
  S.sua=null;
  veLai=()=>{const sl=S.sl[c.l],t=L.tong(c.l,c,g,sl,S.ct),di=K.co2("di",c.id),gym=c.l==="gym"&&c.goi?L.tongGym(c.goi,sl):null;
   const ghi=[...(c.mo?[`Mở cửa ${c.mo}.`]:[]),...(g?.ghi||c.ghi||[])],dau1=!$(".ct",tam),cu=tam.scrollTop,mo=$$("details[open]",tam).map(d=>d.id);
   tamHien(`<article class="ct"><div class="bia" data-l="${c.l}" style="--m:${cf.mau}">${anh(c)||`<figure class="anhlon khonganh" aria-hidden="true">${tem(c.l)}</figure>`}</div>${ve(c,{to:true,h:"h2"})}${tinNhanh(c,g)}${chamDiem(c,g)}${C.co?`<section class="moinguoi" data-moi="${c.id}" aria-label="Điểm của mọi người">${moiNguoi(c)}</section>`:""}
   ${g?`<div class="mang"><div class="d"><span>${c.l==="gym"?"Tổng tiền tập":c.l==="hoc"?"Học phí khóa đầu":"Mang theo"}</span>${t===0?`<span class="so">0đ</span>`:`<span class="so">${L.tien(t)}</span>`}</div>
     ${c.l==="hoc"?`<p class="nho">${g.gio} giờ học, mỗi giờ khoảng ${L.tien(g.gia)}.</p>`:`<div class="d"><div class="dem"><button data-sl="-1" aria-label="Bớt" ${sl<=1?"disabled":""}>−</button><output>${sl} ${cf.nguoi}</output><button data-sl="1" aria-label="Thêm" ${sl>=(c.l==="gym"?24:20)?"disabled":""}>+</button></div>${g.gia2!=null?`<div class="doi"><button data-ct="0" aria-pressed="${!S.ct}">${c.l==="an"?"Trưa thường":"Ngày thường"}</button><button data-ct="1" aria-pressed="${S.ct}">${c.l==="an"?"Tối, cuối tuần":"Cuối tuần"}</button></div>`:""}</div>`}
     ${S.ct&&L.thieuCT(c.l,g)?`<p class="nho">Đây là giá ngày thường. Rạp chưa công bố giá cuối tuần, nên mang dư một chút.</p>`:g.tu&&c.l!=="hoc"?`<p class="nho">Đây là mức thấp nhất, nên mang dư một chút.</p>`:""}${gym&&sl>1?`<p class="nho">Cách mua rẻ nhất: ${muaGym(gym)}.</p>`:""}</div>`
    :`<p>Chưa tìm được giá có nguồn rõ ràng cho chỗ này.</p>`}
   ${g?thuocGia(c,g):""}<div class="bon"><button data-ss="${c.id}" aria-pressed="${K.toi.ss.includes(c.id)}">${soIc}So sánh</button><button data-luu="${c.id}" aria-pressed="${K.co2("luu",c.id)}">${K.co2("luu",c.id)?NUT.dat+"Đã lưu":NUT.luu+"Lưu"}</button><button data-di="${c.id}" aria-pressed="${di}">${NUT.co}Đã đi</button><button data-gui="${c.id}">${NUT.gui}Chia sẻ</button></div>
   <div>${g?.hang?.length?`<details id="hg"><summary>Các mức giá khác</summary><ul class="muc">${g.hang.map(([a,b])=>`<li><span>${esc(a)}</span><b>${L.tien(b)}</b></li>`).join("")}</ul></details>`:""}
   ${ghi.length?`<details id="gh"><summary>Cần biết trước</summary><ul class="can">${ghi.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></details>`:""}<details id="ld"><summary>Lần đầu tới thì làm gì?</summary><ul class="can">${LAN_DAU[c._kieu==="mon"?"mon":c.l].map(x=>`<li>${x}</li>`).join("")}</ul></details>
   <details id="ng"><summary>Giá này lấy từ đâu?</summary>${g?`<p>${g.tin==="cong"?"Nơi công cộng, không bán vé vào cửa.":`${esc(moTaGia(c,g))}. ${g.tin==="chinh"?"Trang chính thức":"Trang bên thứ ba"} <a href="${esc(an(g.nguon))}" target="_blank" rel="noopener">${esc(mien(g.nguon))}</a>, đọc ngày ${ngayVN(g.ngay)}.${L.soNgay(g.ngay)>90?" <b>Đã hơn 3 tháng, nên hỏi lại trước khi đi.</b>":""}`}</p>`:`<p>Vị trí lấy từ bản đồ mở Overture Maps. Giá thì chưa có.</p>`}${w?`<p><a href="${esc(w)}" target="_blank" rel="noopener">Trang của ${esc(c.t)}</a></p>`:""}</details></div>
   ${ganDo(c)}<a class="nut google" href="${esc(L.xemGoogle(c))}" target="_blank" rel="noopener">Xem đánh giá trên Google Maps</a>
   ${CAUHINH.trangFacebook?`<p class="nho"><a href="${fb("Giá ở "+c.t+", "+dangKe(c)+" là: ")}" target="_blank" rel="noopener">${g?"Giá sai? Báo lại":"Bạn biết giá? Góp cho mọi người"}</a>. <a href="${fb("Tôi là chủ của "+c.t+", "+dangKe(c))}" target="_blank" rel="noopener">Đây là chỗ của tôi</a></p>`:""}
   <div class="dinh${g&&"acpv".includes(c.id[0])?" hai":""}">${g&&"acpv".includes(c.id[0])?`<button class="nut" data-vaokeo="${c.id}">${K.toi.rap.includes(c.id)?"Mở chuyến đi":"Thêm vào chuyến"}</button>`:""}<a class="nut chinh" href="${esc(L.chiDuong(c))}" target="_blank" rel="noopener">Chỉ đường tới đây</a></div></article>`,"dac");
   tam.scrollTop=cu;(dau1&&rong.matches?["hg","gh"]:mo).forEach(i=>{const d=$("#"+i,tam);if(d)d.open=true})};
  S.veLai=veLai;veLai();document.title=`${c.t}, ${c.q}: Đi Lần Đầu`;
  mapLam(m=>{const j=K.co(c.l);m.loai(c.l,j.cho,x=>giaCo(x)?(p1(x)===0?"0đ":L.gon(p1(x))):"");m.chon(c);m.toi(c);S.nguoi=()=>{const g=muc(c),k=K.diem(c.id);dungO(m,c,k?N.CHAM[k].ten+(k===3?"!":""):NOI[g],-62,k?{...N.CHAM[k].mat,phu:0}:N.MATGIA[g])};S.nguoi()})};
const soIc=`<svg viewBox="0 0 24 24" aria-hidden="true"><path class="n" d="M9 4H4v16h5zM20 4h-5v16h5zM12 2v20"/></svg>`;
const muaGym=t=>{const d={};t.mua.forEach(m=>d[m]=(d[m]||0)+1);return Object.entries(d).sort((a,b)=>b[0]-a[0]).map(([m,n])=>`${n>1?n+" lần ":""}gói ${m} tháng`).join(" và ")+(t.thang>S.sl.gym?`, tập được ${t.thang} tháng`:"")};
const fb=t=>`https://m.me/${encodeURIComponent(CAUHINH.trangFacebook)}?text=${encodeURIComponent(t)}`;
// ---- so sánh
// Bản đồ giá: mọi chỗ có giá cùng lúc, thu nhỏ theo khung nhìn
M.bando=async()=>{const lan=S.lan,t=await K.tt(),n=Object.values(t.loai).reduce((x,y)=>x+y.coGia,0);if(S.lan!==lan)return;dauTrang("Bản đồ",`${n.toLocaleString("de-DE")} chỗ`,"#/");
  tamHien(`${rong.matches?"":`<section id="thay" aria-live="off"></section>`}<div class="luoi bdl">${THU_TU.map(k=>{const a=t.loai[k];return`<a class="o" style="--m:${LOAI[k].mau}" href="#/${k}">${tem(k)}<b>${LOAI[k].ten}</b><span>${a.tu===0?"có miễn phí":"từ "+L.gon(a.tu)}</span></a>`}).join("")}</div><button class="nut chinh" data-quanhtoi>${NUT.gan}${rong.matches?"Quanh tôi có gì?":"Quanh tôi"}</button>${rong.matches?`<section id="thay" aria-live="off"></section>`:""}`,"dac");
  const J=await napKeo();await S.hoiAnh;if(S.lan!==lan)return;const ds=[J.choi,J.phim,J.an,J.cafe].flatMap(j=>j.cho).filter(giaCo);S.veQuanh=()=>mapLam(m=>{m.hon(ds,c=>p1(c)===0?"0đ":L.gon(p1(c)));m.chon(null);dungO(m,S.vt);m.toi(S.vt||{x:106.7005,y:10.7745},{zoom:15.3,pitch:60});m.trongKhung(()=>thay(m,ds))});S.veQuanh()};
// Máy tính: cột trái liệt kê chỗ đang nằm trong khung bản đồ, kéo tới đâu đổi tới đó. Mỗi hãng một thẻ, gần giữa khung trước
let thayCu="";function thay(m,ds){const o=$("#thay");if(!o)return;const b=m.m.getContainer(),W=b.clientWidth,H=rong.matches?b.clientHeight:tam.getBoundingClientRect().top+24,g=[];for(const c of ds){const p=m.m.project([c.x,c.y]);if(p.x>20&&p.x<W-20&&p.y>50&&p.y<H-10)g.push([Math.hypot(p.x-W/2,p.y-H*.55),c])}g.sort((x,y)=>x[0]-y[0]);
  const cu=new Set,t=[];for(const[,c]of g){const k=c.nhom||c.t;if(cu.has(k)||!hinhThe(c))continue;cu.add(k);t.push(c);if(t.length===8)break}const ma=g.length+t.map(c=>c.id).join();if(ma===thayCu&&o.firstChild)return;thayCu=ma;
  o.innerHTML=`<h2>${g.length?`${g.length.toLocaleString("de-DE")} chỗ đang thấy`:"Khung này chưa có chỗ nào"}</h2>${t.length?`<div class="thay">${t.map((c,i)=>`<a href="#/cho/${c.id}" data-id="${c.id}" style="--m:${LOAI[c.l].mau};--i:${i}">${hinhThe(c)}<em>${p1(c)===0?"Miễn phí":L.gon(p1(c))}</em><b>${esc(c.t)}</b></a>`).join("")}</div>`:""}`}
// Đoán giá: a, b có trong link thì là câu bạn bè thách
M.doan=async(a,b)=>{S.dang="so";S.lop="cotab trangkeo trangdoan";dauTrang("So sánh","","#/");S.td="";document.title="Bên nào rẻ hơn? Đi Lần Đầu";const lan=S.lan,J=await napKeo();await S.hoiAnh;if(S.lan!==lan)return;
  const tim=id=>Object.values(J).map(j=>j.theo.get(id)).find(Boolean),A=tim(a),B=tim(b),cu=new Set;let cap=A&&B&&L.capDuoc(A,B,giaCo(A),giaCo(B),S.ct)?[A,B]:L.capNgau(J,{ct:S.ct}),chon=null,chuoi=0;if(!cap)return khongCo();
  const ve=()=>{const[x,y]=cap,g=cap.map(giaCo),ct=L.ctChung(x.l,...g,S.ct),dv=donVi(x),ten=x.l==="an"&&!g[0].buffet?`${x.nhan[0].toUpperCase()+x.nhan.slice(1)}, ${dv}`:`${LOAI[x.l].ten}, ${dv}`;
    tamHien(DO.html(cap,g.map(z=>L.donGia(z,ct)),{chon,chuoi,nv:nv(),hinh:hinhThe,mon:g.map(z=>z.mon),viec:ten+(g.some(z=>z.gia2!=null)?ct?", cuối tuần":", ngày thường":"")}),"keo bau doan")};
  S.doan=d=>{if(d.doan&&chon==null){const g=cap.map(giaCo),ct=L.ctChung(cap[0].l,...g,S.ct),p=g.map(z=>L.donGia(z,ct));chon=+d.doan;chuoi=p[chon]<p[1-chon]?chuoi+1:0;ve();$("[data-caunua]",tam).focus({preventScroll:true})}
    else if("caunua" in d){cu.add(cap[0].t+cap[1].t);cap=L.capNgau(J,{ct:S.ct,cu})||cap;chon=null;ve();$("[data-doan]",tam).focus({preventScroll:true})}
    else if("thach" in d)return guiDi("Bên nào rẻ hơn?",`Đố bạn: ${cap[0].t} hay ${cap[1].t} rẻ hơn?`,`doan/${cap[0].id}/${cap[1].id}`)};ve()};
M.so=async(a,b)=>{if(!a)return M.doan();
  let A=a&&await K.cho(a),B=b&&await K.cho(b);if(!A)return khongCo();const l=A.l,j=K.co(l),cf=LOAI[l];if(B&&B.l!==l)B=null;
  if(!B){dauTrang("So với chỗ nào?",A.t,"#/cho/"+A.id);const u=L.loc(j.cho,j.gia,{coGia:true,vt:A,xep:null}).filter(c=>c.id!==A.id&&(c.nhom||c.t)!==(A.nhom||A.t)&&(!A._kieu||c._kieu===A._kieu)),seen=new Set(),ds=u.filter(c=>{const k=c.nhom||c.t;if(seen.has(k))return false;seen.add(k);return true}).slice(0,30);
    tamHien(`<div class="ds">${ds.map(c=>`<div>${ve(c).replace(`#/cho/${c.id}`,`#/so/${A.id}/${c.id}`)}</div>`).join("")}</div>`,"dac");mapLam(m=>{m.loai(l,j.cho,x=>giaCo(x)?L.gon(p1(x)):"");m.chon(A);m.toi(A,{zoom:14})});return}
  K.ssDat([A.id,B.id]);dauTrang("So sánh",cf.ten,"#/"+l);
  const veLai=()=>{const sl=S.sl[l],ga=giaCo(A),gb=giaCo(B),ct=L.ctChung(l,ga,gb,S.ct),thieu=S.ct&&!ct,ta=L.tong(l,A,ga,sl,ct),tb=L.tong(l,B,gb,sl,ct),kho=!!(ga?.tu||gb?.tu);
    // Học tiếng so theo giá mỗi giờ, vì số giờ mỗi khóa khác nhau
    const x=l==="hoc"?[ga?.gia??null,gb?.gia??null]:[ta,tb],k=L.chenh(...x),dv=l==="gym"?`khi tập ${sl} tháng`:l==="hoc"?"mỗi giờ học":`cho ${sl} ${cf.nguoi}${ga?.gia2!=null||gb?.gia2!=null?(ct?", cuối tuần":", ngày thường"):""}`;
    const cot=(c,g,t,i)=>`<section data-l="${l}" class="cot${k?.re===i?" thang":""}" style="--m:${LOAI[l].mau}">${k?.re===i?`<span class="nhanre">${kho?"Có thể rẻ hơn":"Rẻ hơn"}</span>`:""}${anh(c,false)||`<div class="anhlon khong">${tem(l)}</div>`}<a class="t" href="#/cho/${c.id}">${esc(c.t)}<small>${esc(c.q)}</small></a><div class="p">${x[i]==null?`<span class="so dai">Chưa có giá</span>`:`${g.tu?"<small>từ</small>":""}${so(x[i])}<small>${l==="hoc"?"mỗi giờ":l==="gym"?`${sl} tháng`:`${sl} ${cf.nguoi}`}</small>`}</div></section>`;
    const hang=(t,u,v,r)=>u==null&&v==null?"":`<div><dd class="${r===0?"x":""}">${u??"chưa rõ"}</dd><dt>${t}</dt><dd class="${r===1?"x":""}">${v??"chưa rõ"}</dd></div>`,T=g=>g?.gia!=null?L.tien(L.donGia(g,false)):null,T2=g=>g?.gia2!=null?L.tien(g.gia2):g?.gia!=null&&!L.thieuCT(l,g)&&(ga?.gia2!=null||gb?.gia2!=null)?"như ngày thường":null;
    const da=S.vt?L.xa(A,S.vt):null,db=S.vt?L.xa(B,S.vt):null;
    tamHien(`<div class="ct"><div class="kq">${k?k.re<0?`<p class="so">Bằng giá nhau</p>`:`<p class="so">${esc((k.re?B:A).t)} ${kho?"có thể rẻ hơn":"rẻ hơn"} <i>${L.tien(k.lech)}</i></p><p>${dv}${A._kieu&&B._kieu&&A._kieu!==B._kieu?".<br>Một bên là buffet, một bên là một phần ăn":""}</p>`:`<p class="so">Chưa so được giá</p><p>Một trong hai chỗ chưa có giá có nguồn.</p>`}</div>
    <div class="doi2">${cot(A,ga,ta,0)}${cot(B,gb,tb,1)}<span class="vs" aria-hidden="true">VS</span><a class="doicho nho" style="text-align:center;padding-top:12px" href="#/so/${B.id}">Đổi chỗ này</a><a class="doicho nho" style="text-align:center;padding-top:12px" href="#/so/${A.id}">Đổi chỗ này</a></div>
    ${l!=="hoc"?`<div class="mang"><div class="d"><div class="dem"><button data-sl="-1" aria-label="Bớt" ${sl<=1?"disabled":""}>−</button><output>${sl} ${cf.nguoi}</output><button data-sl="1" aria-label="Thêm" ${sl>=(l==="gym"?24:20)?"disabled":""}>+</button></div>${ga?.gia2!=null||gb?.gia2!=null?`<div class="doi"><button data-ct="0" aria-pressed="${!ct}">Ngày thường</button><button data-ct="1" aria-pressed="${ct}" ${L.thieuCT(l,ga)||L.thieuCT(l,gb)?"disabled":""}>Cuối tuần</button></div>`:""}</div>${thieu?`<p class="nho">${esc((L.thieuCT(l,ga)?A:B).t)} chưa công bố giá cuối tuần, nên so bằng giá ngày thường.</p>`:""}</div>`:""}
    <dl class="bang">${hang(l==="gym"?"tháng đầu":l==="an"&&ga?.gia2==null&&gb?.gia2==null?"mỗi người":"ngày thường",T(ga),T(gb),l==="hoc"?null:L.chenh(ga?.gia,gb?.gia)?.re)}${l==="gym"||l==="hoc"?"":hang(l==="an"?"tối, cuối tuần":"cuối tuần",T2(ga),T2(gb),L.thieuCT(l,ga)||L.thieuCT(l,gb)||ga?.gia2==null&&gb?.gia2==null?null:L.chenh(ga?.gia2??ga?.gia,gb?.gia2??gb?.gia)?.re)}${l==="hoc"?hang("cả khóa",ga?L.tien(ga.tong):null,gb?L.tien(gb.tong):null)+hang("số giờ",ga?.gio,gb?.gio):""}${da!=null?hang("cách bạn",L.km(da),L.km(db),da<db?0:1):""}${hang("mở cửa",A.mo&&esc(A.mo),B.mo&&esc(B.mo))}${hang("nguồn giá",ga&&(ga.tin==="chinh"?"trang chính thức":ga.tin==="cong"?"nơi công cộng":"bên thứ ba"),gb&&(gb.tin==="chinh"?"trang chính thức":gb.tin==="cong"?"nơi công cộng":"bên thứ ba"))}</dl>
    ${ga?.tu||gb?.tu?`<p class="nho">Có chữ "từ" nghĩa là mới biết mức thấp nhất, lúc bạn đi có thể cao hơn.</p>`:""}
    ${l==="gym"?`<p class="nho"><a href="../gym-tphcm/">So kỹ hơn riêng về phòng gym</a></p>`:""}
    <div class="hang2 dinh"><button class="nut" data-guiso="${A.id}/${B.id}">Chia sẻ</button><a class="nut chinh" href="#/cho/${(k?.re===1?B:A).id}">Xem ${k&&k.re>=0?"chỗ rẻ hơn":"chi tiết"}</a></div></div>`,"dac day")};
  S.veLai=veLai;veLai();mapLam(m=>{m.loai(l,j.cho,x=>giaCo(x)?L.gon(p1(x)):"");m.chi([A.id,B.id]);m.chon(null);m.noi(A,B,"Cách nhau "+L.km(L.xa(A,B)));m.vua([A,B],rong.matches?{pitch:56,bearing:-18}:{})})};
// ---- chọn giúp tôi: ba câu hỏi
const DAO=["an","cafe","phim","choi"]; // "Gì cũng được": bốn việc đi chơi, giá đều tính cho một người
M.chon=async l=>{const h=S.hoi;if(l&&(LOAI[l]||l==="gi")){if(h.l!==l){S.hoi={l};return M.chon(l)}}else{S.hoi={};}
  const t=await K.tt(),b=!S.hoi.l?0:!("o" in S.hoi)?1:!("tran" in S.hoi)?2:3,gi=S.hoi.l==="gi",lan=S.lan;
  const buoc=`<div class="buoc" role="img" aria-label="Câu ${Math.min(b+1,3)} trên 3">${[0,1,2].map(i=>`<i class="${i<=b?"x":""}"></i>`).join("")}</div>`;
  S.lop=S.lop.replace("taonv ","");dauTrang("Chọn giúp tôi","",S.hoi.l&&!gi?"#/"+S.hoi.l:"#/");
  const hien=(h,ds)=>{S.lop="taonv "+S.lop;S.td="";tamHien(GAP.cho(ds,h),"tao gap hoi3")};
  if(b===0){hien(`${buoc}<h2>Bạn muốn làm gì?</h2><div class="luoi">${THU_TU.map(k=>`<a class="o" style="--m:${LOAI[k].mau}" href="#/chon/${k}">${tem(k)}<b>${LOAI[k].ten}</b><span>${t.loai[k].coGia} chỗ</span></a>`).join("")}</div><a class="nut chinh gigi" href="#/chon/gi">Gì cũng được</a>`,THU_TU.map(k=>({l:k,phi:t.loai[k].tu===0,gia:t.loai[k].tu===0?"0đ":"từ "+L.gon(t.loai[k].tu)})));return}
  const js=await Promise.all((gi?DAO:[S.hoi.l]).map(K.nap)),cho=js.flatMap(j=>j.cho).filter(c=>K.diem(c.id)!==1),cf=LOAI[S.hoi.l];if(S.lan!==lan)return;
  const mau=()=>{const d=cho.filter(giaCo),x=[...Map.groupBy?Map.groupBy(d,c=>c.l+p1(c)).values():d.map(c=>[c])].map(y=>y[0]).sort((u,v)=>p1(u)-p1(v)),n=Math.min(7,x.length);return Array.from({length:n},(_,i)=>x[Math.floor(i*x.length/n)]).map(c=>({l:c.l,phi:p1(c)===0,gia:p1(c)===0?"0đ":L.gon(p1(c))}))};
  if(b===1){const q={};cho.forEach(c=>{if(giaCo(c))q[c.q]=(q[c.q]||0)+1});hien(`${buoc}<h2>Đi từ đâu?</h2><div class="chonlua"><button class="nut chinh" data-vitri style="justify-content:center">${NUT.gan}Dùng vị trí của tôi</button><div class="quans">${Object.keys(q).sort((a,b)=>a.localeCompare(b,"vi",{numeric:true})).map(x=>`<button data-quan="${esc(x)}">${esc(x)}</button>`).join("")}</div><button class="nut" data-quan="" style="justify-content:center">Đâu cũng được</button></div><p class="nho" style="margin-top:12px">Vị trí chỉ tính trên máy của bạn, không gửi đi đâu.</p>`,mau());return}
  if(b===2){const n=gi?[0,1e5,3e5]:S.hoi.l==="an"?[5e4,1e5,3e5]:L.nacTien(js[0].gia,cho,S.ct);hien(`${buoc}<h2>${S.hoi.l==="gym"?"Mỗi tháng tới bao nhiêu?":S.hoi.l==="hoc"?"Mỗi giờ học tới bao nhiêu?":"Mỗi người tới bao nhiêu?"}</h2><div class="chonlua">${n.map(x=>{const d=cho.filter(c=>giaCo(c)&&p1(c)<=x).length;return `<button class="nut" data-tran="${x}">${x===0?"Chỉ chỗ miễn phí":"Tới "+L.tien(x)}<small>${d} chỗ</small></button>`}).join("")}<button class="nut chinh" data-tran="" style="justify-content:center">Bao nhiêu cũng được</button></div>`,mau());return}
  // máy gắp: mỗi loại tự lọc theo giá và quãng đường, rồi bỏ chung vào máy
  const kqs=js.map((j,i)=>L.chon(j.cho.filter(c=>K.diem(c.id)!==1),j.gia,{vt:S.hoi.o,tran:S.hoi.tran,ct:S.ct,n:gi?2:7})),ds=[];for(let k=0;k<7&&ds.length<7;k++)kqs.forEach((q,i)=>{if(q.ds[k]&&ds.length<7)ds.push({c:q.ds[k],q,l:q.ds[k].l,phi:p1(q.ds[k])===0,gia:p1(q.ds[k])===0?"0đ":L.gon(p1(q.ds[k]))})});
  if(!ds.length){tamHien(`<div class="hoi">${buoc}<h2>Không có chỗ nào vừa số tiền này</h2><button class="nut chinh" data-hoilai>Chọn lại</button></div>`,"dac");return}
  let conLai=ds.length;const cau=()=>`<h2>${conLai>1?`${conLai} chỗ hợp với bạn đang ở trong máy`:ds.length>1?"Còn một chỗ cuối trong máy":"Chỉ có một chỗ hợp với bạn"}</h2><p class="nho">${[S.hoi.quan||(S.hoi.o?"Gần bạn":""),S.hoi.tran==null?"":S.hoi.tran===0?"chỉ chỗ miễn phí":"tới "+L.tien(S.hoi.tran)].filter(Boolean).join(", ")||"Chạm vào kính để di chuyển càng gắp."}</p><button class="nut chinh to" data-gap>Gắp!</button><button class="doicho" data-hoilai>Trả lời lại từ đầu</button>`;
  S.lop="taonv "+S.lop;S.td="";tamHien(GAP.html(ds,cau()),"tao gap");S.map?.dung();
  const mat=g=>{const x=$(".canh",tam);if(x)x.innerHTML=N.banThan({...nv(),ban:0,...(g==="cho"?{mat:3,mieng:3}:g==="so"?{mat:4,mieng:4}:g==="vui"?{mat:1,mieng:1}:N.MATGIA[g])});x?.classList.toggle("vuiqua",g==="vui"||g==="phi"||g==="re")};
  const may=GAP.song(tam,ds,{mat,trung(i,con){const{c,q}=ds[i],g=muc(c);conLai=con||ds.length;mat(g||"vui");
    $(".gapdo",tam).innerHTML=`<div class="keoqua">${ve(c,{to:true,h:"h2"})}<p class="lydo">${esc(L.viSao(c,giaCo(c),{vt:S.hoi.o,ct:S.ct,...q},LOAI[c.l].dem))}</p></div><div class="hang2">${ds.length>1?`<button class="nut" data-khac>${con?"Gắp lại":"Bỏ lại vào máy"}</button>`:`<button class="nut" data-hoilai>Chọn lại</button>`}<a class="nut chinh" href="#/cho/${c.id}">Đi chỗ này</a></div>`;
    $(".gapdo .nut.chinh",tam).focus({preventScroll:true})}});
  S.gap=()=>{$("[data-gap]",tam).disabled=true;may.gap()};S.khac=()=>{$(".gapdo",tam).innerHTML=cau();$("[data-gap]",tam).disabled=true;may.lai().then(()=>{const n=$("[data-gap]",tam);if(n){n.disabled=false;n.focus({preventScroll:true})}})};S.lia=may.lia};
// ---- của tôi
M.toi=async()=>{dauTrang("Của tôi","","#/");const lay=async k=>(await Promise.all(K.toi[k].map(x=>K.cho(x.id).catch(()=>null)))).filter(Boolean);const[di,lu,t]=await Promise.all([lay("di"),lay("luu"),K.tt()]);S.daDi=di;veDen();
  const dsDi=()=>S.xepDi==="diem"?L.xepDiem(di,K.diem):[...di].reverse();
  S.xepLai=()=>{$$("[data-xepdi]",tam).forEach(b=>b.setAttribute("aria-pressed",(b.dataset.xepdi==="diem")===(S.xepDi==="diem")));$("#dsdi",tam).innerHTML=dsDi().map(c=>`<div>${ve(c,{hoi:true})}</div>`).join("")};
  const veLai=()=>tamHien(`<div class="ct"><div class="toinv"><a class="hinh" href="#/nhanvat" aria-label="Sửa nhân vật">${N.banThan(nv())}</a><div><p class="so">${di.length?`Đã tô màu ${di.length} chỗ`:"Bản đồ của bạn còn trắng đen"}</p>${di.length?"":"<p>Đi một chỗ mới rồi bấm Đã đi, quanh đó sẽ có màu.</p>"}<a href="#/nhanvat">${K.toi.nv?"Đổi dáng nhân vật":"Tạo nhân vật của bạn"}</a></div></div>
   ${di.length?`<button class="nut chinh" data-khoe>Chia sẻ bản đồ của tôi</button>`:`<a class="nut chinh" href="#/chon">Chọn chỗ đầu tiên</a>`}
   <h3>Phần thưởng khi đi</h3><div class="qua" tabindex="0" role="group" aria-label="Phần thưởng khi đi">${N.QUA.map(([k,i,,n,t],x)=>{const d=dem()[N.QUA[x][2]]||0,mo=d>=n,ten=(k==="mu"?N.MU:N.LOXE)[i];return`<${mo?`button data-doi="${x}"`:"div"} class="${mo?"mo1":""}" ${mo?`aria-label="Dùng ${ten}"`:""}>${(k==="mu"?N.banThan:N.nguoiXe)({...nv(),ban:0,cam:0,[k]:i})}<b>${ten}</b><span>${mo?"Đã mở":`${d}/${n} ${t}`}</span></${mo?"button":"div"}>`}).join("")}</div>
   ${lu.length?`<h3>Đã lưu</h3><div class="ds">${lu.map(c=>`<div>${ve(c)}</div>`).join("")}</div>`:""}${di.length?`<div class="dongdau"><h3>Đã đi</h3>${di.length>1?`<div class="doi"><button data-xepdi="moi" aria-pressed="${S.xepDi!=="diem"}">Mới đi</button><button data-xepdi="diem" aria-pressed="${S.xepDi==="diem"}">Điểm cao</button></div>`:""}</div><div class="ds" id="dsdi">${dsDi().map(c=>`<div>${ve(c,{hoi:true})}</div>`).join("")}</div>`:""}
   <details><summary>Dữ liệu của bạn</summary><p class="nho">Danh sách này chỉ nằm trên máy bạn. Sở thích dùng để gợi ý cũng vậy. Đổi máy thì tải bản sao rồi nạp lại.</p><div class="hang2" style="grid-template-columns:1fr 1fr"><button class="nut" data-tai style="font-size:19px">Tải bản sao</button><label class="nut" style="font-size:19px;cursor:pointer">Nạp bản sao<input class="an" type="file" accept="application/json,.json" data-nap></label></div><button class="doicho" data-xoa>Xóa hết dữ liệu trên máy này</button></details></div>`,"dac");
  S.veLai=null;veLai();mapLam(m=>{m.loai(null);m.chon(null);m.trang(true);dungO(m,di.at(-1)||S.vt||{x:106.7035,y:10.7765});di.length?m.vua(di,{pitch:58,bearing:-20}):m.bay({center:[106.7,10.785],zoom:13.6,pitch:62})})};
// ---- nhân vật
M.nhanvat=async()=>{dauTrang("Nhân vật của bạn","","#/");S.td="";tamHien(T.html(),"tao");T.song(tam,K.toi.nv,{dem:dem(),bao,
  xong:o=>{K.nvDat(o);bao("Đã lưu nhân vật trên máy này");location.hash="#/"},
  the:async o=>{const f=new File([await T.tamThe(o)],"nhan-vat.png",{type:"image/png"});try{if(navigator.canShare?.({files:[f]})&&!rong.matches){await navigator.share({files:[f]});return}}catch(e){if(e.name==="AbortError")return}tai(f,"nhan-vat.png");bao("Đã tải ảnh về máy")}})};
// ---- tìm
M.tim=async()=>{dauTrang("Tìm","","#/");tamHien(`<label class="oTim">${NUT.tim}<span class="an">Tên chỗ hoặc tên đường</span><input type="search" placeholder="Tên chỗ hoặc tên đường" autocomplete="off" enterkeyhint="search"></label><div id="kq" aria-live="polite"></div>`,"dac day");
  const o=$("input",tam),kq=$("#kq");o.focus();const lan=S.lan;let tat=null;// Chưa gõ gì: bày sẵn món hay tìm, giá thấp nhất và vài câu tìm mẫu
  const GOI=["phở","cơm tấm","bún bò","bánh mì","cà phê","bún chả"],CAU=["buffet dưới 300k","cơm tấm q1","bảo tàng","phim dưới 50k","nguyễn trãi"];
  const goi=()=>`<div class="goi">${GOI.map(x=>{const a=S.mon?.[x]?.[0],g=Math.min(...tat.filter(c=>giaCo(c)&&(x==="cà phê"?c.l==="cafe":c.nhan===x)).map(p1));return`<button data-goi="${x}">${a?`<img src="anh/${esc(a.f)}" alt="" decoding="async">`:""}<b>${x[0].toUpperCase()+x.slice(1)}</b>${g<1/0?`<em>từ ${L.gon(g)}</em>`:""}</button>`}).join("")}</div><div class="cau">${CAU.map(x=>`<button class="chip" data-goi="${x}">${x[0].toUpperCase()+x.slice(1)}</button>`).join("")}</div><p class="nho">Gõ không cần dấu. Ảnh món là ảnh minh họa.</p>`;
  const lam=()=>{if(!tat){kq.innerHTML=o.value?`<p class="nho">Đang tải danh sách chỗ…</p>`:"";return}const r=L.tim(tat,o.value,40);kq.innerHTML=o.value.trim().length<2?goi():r.length?`${r.gan?`<p class="nho">Không có đúng tên đó. Gần giống nhất:</p>`:""}<div class="ds">${r.map(c=>rong.matches?`<div>${ve(c)}</div>`:`<div class="the coanh"><a class="am" href="#/cho/${c.id}" tabindex="-1" aria-hidden="true" style="--m:${LOAI[c.l].mau}">${hinhThe(c)||tem(c.l)}</a>${ve(c)}</div>`).join("")}</div>`:`<div class="trong"><p>Không thấy chỗ nào tên như vậy. Dữ liệu mới có khu nội thành, và có thể thiếu quán nhỏ.</p><a class="nut" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.value.trim()+" TP.HCM")}" target="_blank" rel="noopener">Tìm trên Google Maps</a></div><h2 class="thutim">Hoặc thử món này</h2>${goi()}`};
  let t;o.oninput=()=>{clearTimeout(t);t=setTimeout(lam,110)};S.veLai=()=>{if(!o.value)lam()};
  kq.onclick=e=>{const b=e.target.closest("[data-goi]");if(b){o.value=b.dataset.goi;lam();tam.scrollTop=0}};
  const v=await Promise.all(THU_TU.map(K.nap));if(S.lan!==lan)return;tat=v.flatMap(j=>j.cho);lam()};
// ---- nguồn và quyền riêng tư
M.nguon=async()=>{const t=await K.tt();dauTrang("Giá lấy từ đâu?","","#/");const cg=Object.values(t.loai).reduce((a,b)=>a+b.coGia,0);
  tamHien(`<div class="bai"><p>Mỗi giá trên vé đều có đường dẫn tới trang đã đọc và ngày đọc. Lần kiểm tra gần nhất: ${ngayVN(t.ngay)}. <a href="#/hoikho">Câu hỏi thường gặp</a></p>
  <ul class="can"><li>${cg.toLocaleString("de-DE")} trên ${t.tong.toLocaleString("de-DE")} chỗ đã có giá. Chỗ còn lại ghi "Chưa có giá", không đoán.</li><li>Giá chuỗi áp dụng chung cho mọi chi nhánh, từng nơi có thể lệch.</li><li>Không ai trả tiền để lên trước. Lúc mới mở, quán nhỏ và chỗ chơi có ảnh đứng đầu, rồi tới các chuỗi. Bấm lọc thì xếp theo giá${C.co?", khoảng cách hoặc điểm người dùng chấm":" hoặc khoảng cách"}.</li><li>Quán có thể đã dọn hoặc đóng cửa. Nên xem lại trên Google Maps trước khi đi xa.</li></ul>
  ${C.co?`<h2>Đánh giá cao tính thế nào?</h2><ul class="can"><li>Đủ ${L.DU} người chấm mới được xếp hạng.</li><li>Sẽ quay lại được 1 điểm, Tạm được nửa điểm, Không quay lại 0 điểm, rồi chia trung bình.</li><li>Mỗi chỗ cộng sẵn ${L.DU} phiếu ở mức giữa, để chỗ ít người chấm không nhảy lên đầu.</li><li>Không xóa phiếu chê. Mỗi máy chỉ có một phiếu cho mỗi chỗ, nhưng người có nhiều máy vẫn chấm được nhiều lần.</li></ul>`:""}<h2>Quyền riêng tư</h2><p>${C.co?`Không cần tài khoản. Chỗ bạn lưu và chỗ đã đi chỉ nằm trên máy bạn. Điểm bạn chấm và câu trả lời về giá được gửi tới máy chủ Cloudflare để cộng chung, kèm một mã ngẫu nhiên của máy. Máy chủ không lưu tên, vị trí hay địa chỉ mạng của bạn. Lần chấm đầu, Cloudflare kiểm tra bạn là người thật. Trang cũng đếm số lượt vào và số lần bấm Chỉ đường, Gợi ý cho tôi, Gửi cho mọi người, mở link chuyến đi và trả lời giá sau khi đi mỗi ngày. Khi bạn gửi chuyến đi hoặc bình chọn, máy chủ giữ lựa chọn và dáng nhân vật của bạn 14 ngày, ai có link chuyến đi đều thấy.</p><p>${C.bat()?"Điểm của bạn đang được cộng chung.":"Bạn đang tắt cộng chung."} <button class="doicho" data-gop>${C.bat()?"Rút hết điểm của tôi":"Cộng vào điểm chung"}</button></p><p>`:"Không cần tài khoản. Chỗ bạn lưu, chỗ đã đi và điểm bạn chấm chỉ nằm trên máy bạn."} Vị trí chỉ dùng để tính khoảng cách ngay trên máy, không lưu và không gửi đi.${CAUHINH.demNguoiXem?" Trang đếm số lượt xem bằng GoatCounter, không dùng cookie.":C.co?" Trang không dùng cookie.":" Trang không dùng cookie và không theo dõi."} Ảnh phòng gym tải từ YouTube, nên YouTube biết bạn đã mở ảnh đó.</p>
  <h2>Dữ liệu và bản quyền</h2><ul><li>Vị trí: <a href="https://overturemaps.org" target="_blank" rel="noopener">Overture Maps Foundation</a>, giấy phép CDLA Permissive 2.0 và Apache 2.0</li><li>Bản đồ: © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>, ODbL, đóng gói bởi <a href="https://protomaps.com" target="_blank" rel="noopener">Protomaps</a></li><li>Móng nhà: <a href="https://overturemaps.org" target="_blank" rel="noopener">Overture Maps</a> gộp từ OpenStreetMap, Microsoft và Google, ODbL. Chiều cao nhà: <a href="https://sites.research.google/gr/open-buildings/temporal/" target="_blank" rel="noopener">Google Open Buildings 2.5D</a>, CC BY 4.0. Cây: bản đồ tán cây của Meta và Viện Tài nguyên Thế giới, CC BY 4.0</li><li>Nhà trên bản đồ là tranh minh họa. Vị trí và chiều cao lấy từ dữ liệu trên; màu tường, cửa sổ, kiểu mái do máy tự vẽ. Xe và tàu chạy cho vui mắt, không phải tình hình giao thông thật. Nơi vệ tinh thấy có nhà mà chưa có móng thì máy chia lô cho kín, nên đừng dùng để đo đất hay tìm số nhà</li><li>Vẽ bản đồ: <a href="lib/maplibre-LICENSE.txt">MapLibre GL JS</a>, PMTiles, giấy phép BSD</li><li>Ảnh: tên tác giả, năm chụp và giấy phép ghi trên từng ảnh, bấm vào để xem ảnh gốc. Ảnh đã được thu nhỏ</li></ul>
  <h2>Bảng giá đọc nhanh</h2><p><a href="gia/rap-phim/">Rạp phim</a>, <a href="gia/ca-phe/">cà phê</a>, <a href="gia/mon-binh-dan/">cơm, phở, gà rán</a>, <a href="gia/buffet/">buffet</a>, <a href="gia/vui-choi/">chỗ chơi</a>, <a href="gia/phong-gym/">phòng gym</a>, <a href="gia/hoc-tieng/">học tiếng</a></p>
  ${CAUHINH.trangFacebook?`<a class="nut chinh" href="${fb("Tôi là chủ một chỗ trên bản đồ: ")}" target="_blank" rel="noopener">Đây là chỗ của tôi</a>`:""}<button class="nut" data-offline>Tải bản đồ để dùng khi mất mạng (54 MB)</button></div>`,"dac day")};
// ---- câu hỏi khó: trả lời thẳng, kể cả chỗ còn yếu
M.hoikho=async()=>{const js=await Promise.all(THU_TU.map(K.nap)),n={chinh:0,ba:0,cong:0};js.forEach(j=>j.cho.forEach(c=>{const g=giaCo(c);if(g)n[g.tin]++}));dauTrang("Câu hỏi thường gặp","","#/");
  const h=(a,b)=>`<details><summary>${a}</summary><p>${b}</p></details>`,s=x=>x.toLocaleString("de-DE");
  tamHien(`<div class="bai hoikho">${h("Giá ở đây có thật không?",`Không. Mở một chỗ có giá, bấm "Giá này lấy từ đâu?" là thấy trang gốc và ngày đọc. Hiện ${s(n.chinh)} chỗ lấy từ trang chính thức, ${s(n.ba)} chỗ lấy từ trang bên thứ ba, ${s(n.cong)} chỗ công cộng vào miễn phí.`)}
  ${h("Có giá của quán nhỏ không?","Có hơn 240 quán nhỏ: cơm tấm, phở, bún, bánh mì, cơm gà. Phần lớn giá lấy từ bài viết trên mạng, nên quán có thể đã đổi giá. Quán nào chưa tìm được giá thì ghi là chưa có, không đoán.")}
  ${h("Trang này khác gì Google Maps?","Muốn xem đường, giờ mở cửa hay đọc bình luận thì Google Maps tốt hơn. Trang này chỉ làm một việc: đặt giá của hai chỗ cạnh nhau, tính theo cùng một đơn vị, kèm nguồn.")}
  ${h("Tới nơi thấy giá khác thì sao?","Có thể xảy ra, nhất là quán chuỗi vì mỗi chi nhánh có thể lệch. Buffet còn thêm thuế và nước. Giá ở đây là để ước lượng, nên hỏi lại trước khi đi. Đi rồi thì bấm Đã đi và báo giá thật cao hay thấp hơn.")}
  ${h("Quán có trả tiền để được lên trước không?",'Không ai cả. Lúc mới mở, quán nhỏ và chỗ chơi có ảnh đứng đầu. Bấm lọc thì xếp theo giá, khoảng cách hoặc điểm người dùng chấm. Sau này nếu có quảng cáo thì sẽ ghi rõ chữ Quảng cáo và không đổi thứ tự.')}
  ${C.co?h("Chủ quán tự chấm điểm cho mình được không?",`Gian lận được một phần. Mỗi máy chỉ có một phiếu cho mỗi chỗ và phải qua bước kiểm tra người thật, nhưng ai có nhiều máy vẫn chấm được nhiều lần. Vì vậy điểm chỉ để tham khảo, đủ ${L.DU} người mới xếp hạng, và số người chấm luôn hiện ra.`):""}
  ${h("Trang có theo dõi tôi không?",'Không cookie, không tài khoản, không lưu vị trí. Những gì được gửi đi đều ghi ở trang <a href="#/nguon">Giá lấy từ đâu</a>.')}
  <a class="nut chinh" href="#/cho/v1772cc0">Xem thử một chỗ</a></div>`,"dac day")};
function khongCo(){dauTrang("Không thấy","","#/");tamHien(`<div class="trong"><p>Đường dẫn này cũ hoặc bị thiếu chữ.</p><a class="nut chinh" href="#/">Về trang đầu</a></div>`,"dac")}
// ---- điều hướng
async function di(){let h=location.hash.replace(/^#\/?/,"");try{h=decodeURIComponent(h)}catch{h="?"}const p=h.split("/"),k=p[0],cua=Object.hasOwn;S.dang=k;const lan=++S.lan;S.lop=(k===""?"trangnha ":k==="bando"?"trangban ":k==="cho"?"trangcho ":k==="nhanvat"?"taonv ":"")+(["","bando","toi","chon","so"].includes(k)&&!p[1]?"cotab":"");S.veLai=null;document.title="Đi Lần Đầu: biết giá trước khi tới, TP.HCM";S.map?.dung();S.map?.song(false);S.map?.noi();S.map?.trongKhung?.(null);S.chuot?.dong();if(k!=="toi"&&S.map)S.map.trang(false);
  const cham=setTimeout(()=>{if(S.lan===lan&&S.daVe!==lan)tamHien(`<div class="trong" role="status"><p>Đang mở…</p></div>`,"dac")},500);
  try{const f=cua(LOAI,k)?()=>manLoai(k):cua(M,k)?()=>M[k](...p.slice(1)):khongCo;await f();clearTimeout(cham);if(S.lan!==lan)return;if(lan>1&&k!=="tim")tam.focus({preventScroll:true})}
  catch(e){clearTimeout(cham);if(S.lan!==lan)return;console.warn(e);dauTrang("Mất kết nối","","#/");tamHien(`<div class="trong"><p>Chưa tải được dữ liệu. Kiểm tra mạng rồi thử lại.</p><button class="nut chinh" data-lai>Thử lại</button></div>`,"dac")}}
function viTri(xong){if(!navigator.geolocation)return bao("Máy này không cho lấy vị trí");bao("Đang tìm vị trí của bạn");navigator.geolocation.getCurrentPosition(async p=>{const v={x:p.coords.longitude,y:p.coords.latitude},b=(await K.tt()).khung;if(v.x<b[0]||v.x>b[2]||v.y<b[1]||v.y>b[3])return bao("Bạn đang ở ngoài khu bản đồ. Hãy chọn một quận.");S.vt=v;S.map?.toiDay(v);$("#bao").className="";xong(v)},()=>bao(/FBAN|FBAV|Zalo|Instagram/i.test(navigator.userAgent)?"Chưa lấy được vị trí. Mở trang này bằng Chrome hoặc Safari thì được.":"Chưa lấy được vị trí. Bạn chọn quận cũng được.",null,null,5000),{enableHighAccuracy:true,timeout:9000,maximumAge:120000})}
async function guiDi(t,x,h){const u=new URL(location.pathname+"#/"+h,location.href).href;try{if(navigator.share){await navigator.share({title:t,text:x,url:u});return}}catch(e){if(e.name==="AbortError")return}try{await navigator.clipboard.writeText(x+" "+u);bao("Đã chép đường dẫn, giờ bạn dán để gửi")}catch{bao(u)}}
async function xeVe(id){const c=await K.cho(id),da=K.co2("di",id);const v=$(".vl .cuong",tam);
  if(!da&&v&&!matchMedia("(prefers-reduced-motion:reduce)").matches){const r=v.getBoundingClientRect(),m=v.cloneNode(true);m.classList.add("manh");m.style.setProperty("--m",LOAI[c.l].mau);Object.assign(m.style,{left:r.left+"px",top:r.top+"px",width:r.width+"px",height:r.height+"px",margin:0});document.body.append(m);setTimeout(()=>m.remove(),980);v.parentElement.classList.add("xe");await new Promise(x=>setTimeout(x,520))}
  const truoc=dem(),cu=K.daDi(id);if(da&&cu?.cham)C.gui(id,null);K.doi("di",id,{ngay:new Date().toLocaleDateString("sv")});await napDaDi();S.veLai?.();S.dang==="cho"&&S.nguoi?.();$(".cham",tam)?.scrollIntoView({block:"nearest"});const nd=$("[data-den]");if(nd)nd.outerHTML=nutToi();
  if(da)bao("Đã bỏ khỏi bản đồ của bạn","Hoàn tác",async()=>{K.traLai(cu);if(cu.cham)C.gui(id,cu);await napDaDi();if(S.dang==="cho"&&location.hash.endsWith(id)){S.veLai?.();S.nguoi?.()}});else{S.map?.nhip(c);S.map?.loang(c,()=>S.dang==="toi");const q=N.QUA.find(([k,i])=>!N.daMo(k,i,truoc)&&N.daMo(k,i,dem()));if(q)return bao(`Mở được ${(q[0]==="mu"?N.MU:N.LOXE)[q[1]].toLowerCase()}!`,"Dùng ngay",()=>{K.nvDat({...nv(),[q[0]]:q[1]});location.hash="#/nhanvat"},9000);bao(K.toi.di.length===1?"Chỗ đầu tiên đã có màu!":`Đã tô màu ${K.toi.di.length} chỗ`,"Xem bản đồ",()=>location.hash="#/toi")}}
async function khoe(){ // ảnh dọc 1080 x 1350: bản đồ, nhân vật và số chỗ đã đi
  const m=S.map?.m,c=document.createElement("canvas");c.width=1080;c.height=1350;const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,1080,1350);
  if(m){await new Promise(r=>{m.once("render",()=>{const s=m.getCanvas(),k=Math.max(1080/s.width,1350/s.height);x.drawImage(s,(1080-s.width*k)/2,0,s.width*k,s.height*k);r()});m.triggerRepaint()})}
  await document.fonts.load("700 80px C","Đ").catch(()=>{});const n=K.toi.di.length;x.lineJoin="round";x.fillStyle="#fff";x.strokeStyle="#17142a";x.lineWidth=12;x.beginPath();x.moveTo(-20,1010);x.lineTo(1100,930);x.lineTo(1100,1370);x.lineTo(-20,1370);x.closePath();x.fill();x.stroke();
  x.drawImage(await T.anhNguoi(K.toi.nv),30,640,430,688);x.fillStyle="#17142a";x.font="700 92px C";x.fillText(`Tôi đã tô màu`,470,1090);x.fillStyle="#ee2c1c";x.fillText(`${n} chỗ`,470,1180);const w=x.measureText(`${n} chỗ `).width;x.fillStyle="#17142a";x.fillText("ở Sài Gòn",470+w,1180);x.font="700 44px C";x.fillText("Đi Lần Đầu",470,1262);x.font="400 24px B";x.textAlign="right";x.fillText("Bản đồ © OpenStreetMap contributors",1050,1318);
  const b=await new Promise(r=>c.toBlob(r,"image/jpeg",.9)),f=new File([b],"ban-do-cua-toi.jpg",{type:"image/jpeg"});try{if(navigator.canShare?.({files:[f]})){await navigator.share({files:[f],text:"Bản đồ của tôi ở Sài Gòn"});return}}catch(e){if(e.name==="AbortError")return}tai(b,"ban-do-cua-toi.jpg");bao("Đã tải ảnh về máy")}
function tai(b,t){const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=t;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
document.addEventListener("click",async e=>{if(e.target.closest("a.nut.chinh[href*='/maps/dir/']"))C.dem("chiduong");if(e.target.closest("[data-henkeo]"))NH.hen(S.kq.map(c=>c.id).join("-"));const n=e.target.closest("button,[data-lui]");if(!n)return;const d=n.dataset,l=S.dang;
  if("lui" in d){if(S.lan>1&&history.length>1&&S.truoc){e.preventDefault();history.back()}return}
  if(d.ss){const t=K.ssDoi(d.ss);$$(`[data-ss="${d.ss}"]`).forEach(b=>b.setAttribute("aria-pressed",t.includes(d.ss)));$$("[data-ss]").forEach(b=>b.setAttribute("aria-pressed",t.includes(b.dataset.ss)));const s=$("[data-so]");if(s)s.outerHTML=nutSo(s.dataset.so);else if(t.length===2)bao("Đủ 2 chỗ","So ngay",()=>location.hash="#/so/"+t.join("/"));else if(t.includes(d.ss)&&S.dang==="cho")location.hash="#/so/"+d.ss}
  else if(d.so){const j=K.co(d.so),t=K.toi.ss.filter(i=>j.theo.has(i));if(t.length)location.hash="#/so/"+t.join("/");else{const g=S.ds.filter(giaCo),a=g[0]||j.cho.find(giaCo),k=a.nhom||a.t,b=(g.length>1?g:j.cho.filter(giaCo)).filter(c=>(c.nhom||c.t)!==k&&p1(c)!==p1(a)).sort((x,y)=>L.xa(x,a)-L.xa(y,a))[0]||j.cho.filter(giaCo).find(c=>(c.nhom||c.t)!==k);location.hash=`#/so/${a.id}${b?"/"+b.id:""}`}}
  else if(d.chip){const o=S.loc[l];if(d.chip==="gan"){if(S.vt&&!o.xep){S.vt=null;S.veLai()}else viTri(()=>{o.xep=null;S.veLai();S.map?.vua([S.vt,...S.ds.slice(0,8)])})}else if(d.chip==="re"||d.chip==="diem"){o.xep=o.xep===d.chip?null:d.chip;S.veLai();if(o.xep)S.map?.vua(S.ds.slice(0,12))}else if(d.chip==="kieu"){o.kieu=o.kieu===d.v?null:d.v;o.nhan=o.nho=null;S.veLai();S.map?.vua(gan(S.ds))}else if(d.chip==="nho"){o.nho=!o.nho;o.nhan=o.kieu=null;S.veLai();S.map?.vua(gan(S.ds))}else if(d.chip==="nhan"){o.nhan=o.nhan===d.v?null:d.v;S.veLai();if(o.nhan&&!S.ds.length){o.coGia=false;S.veLai()}if(S.ds.length)S.map?.vua(gan(S.ds))}else{o[d.chip]=!o[d.chip];S.veLai()}}
  else if("xem" in d){S.danhSach=!S.danhSach;S.veLai()}
  else if("them" in d){const o=S.loc[l],r=$(".ray")?.scrollLeft,t=tam.scrollTop;o.n=(o.n||24)+48;S.veLai();if($(".ray"))$(".ray").scrollLeft=r;tam.scrollTop=t}
  else if("bo" in d){S.loc[l]={};S.veLai()}
  else if(d.sl){const k=S.dang==="cho"||S.dang==="so"?(await K.cho(location.hash.split("/")[2])).l:l;S.sl[k]=Math.max(1,S.sl[k]+ +d.sl);S.veLai();$(`[data-sl="${d.sl}"]:not(:disabled)`)?.focus({preventScroll:true})}
  else if(d.ct){S.ct=d.ct==="1";S.veLai();$(`[data-ct="${d.ct}"]`)?.focus({preventScroll:true})}
  else if(d.luu){guCua(d.luu,K.co2("luu",d.luu)?-1.5:1.5);bao(K.doi("luu",d.luu)?"Đã lưu vào Của tôi":"Đã bỏ lưu");S.veLai()}
  else if(d.di){n.disabled=true;await xeVe(d.di)}
  else if(d.cham){const lan1=!K.diem(d.id);if(lan1)guCua(d.id,{3:2,2:.5,1:-2}[d.cham]);if(/Xem bản đồ/.test($("#bao").textContent))$("#bao").className="";K.ghiDi(d.id,{cham:+d.cham});C.gui(d.id,K.daDi(d.id));if(!lan1&&S.sua===d.id&&!$("#hoigia"))S.sua=null;S.veLai();S.nguoi?.();($(".cham [data-giadung]",tam)||$(".cham [data-sua]",tam))?.focus({preventScroll:true});$(".cham",tam).scrollIntoView({block:"nearest"});if($(".cham.xong"))bao("Đã chấm")}
  else if(d.giadung){const c=await K.cho(d.id);K.ghiDi(d.id,{gia:d.giadung,luc:p1(c)});C.gui(d.id,K.daDi(d.id));S.sua=null;S.veLai();$(".cham [data-sua]",tam)?.focus({preventScroll:true});bao(C.bat()?"Đã chấm, cảm ơn bạn":"Đã chấm, lưu trên máy này")}
  else if(d.sua){S.sua=d.sua;S.veLai();$(".cham [data-cham]",tam)?.focus({preventScroll:true})}
  else if(d.dip||d.kn||d.kbe||d.kb)datKeo(d);
  else if("lenkeo" in d||"bakhac" in d)lenKeo(n);
  else if(d.buoi||"kieu" in d&&S.dang==="bakeo"){if(d.buoi)S.buoi=d.buoi;else S.kieu=d.kieu;await lenKeo();$(d.buoi?`[data-buoi="${d.buoi}"]`:`[data-kieu="${d.kieu}"]`,tam)?.focus({preventScroll:true})}
  else if(d.doive)await moBang(+d.doive).catch(()=>bao("Chưa tải được dữ liệu. Kiểm tra mạng rồi thử lại."));
  else if(d.bove){const c=S.kq[+d.bove];K.guThem(Y.nhomCua(c),-.5);await suaKeo(S.kq.filter(x=>x!==c),null);bao("Đã bỏ "+c.t)}
  else if(d.vaokeo)vaoKeo(d.vaokeo);
  else if("ruke" in d){C.dem("ruke");const k=S.kq;if(!C.co)moiNhom(k,duongKeo(k).slice(2));else{const r=NH.phongCua(k.map(c=>c.id).join("-"),Math.max(2,S.keo.n)),h=duongKeo(k)+"/"+r;moiNhom(k,h.slice(2));S.tuBau=r;history.pushState(null,"",h);await di()}}
  else if(d.bau)await S.bau(+d.bau);
  else if(d.dgia||d.dcham||d.dbo||d.dsua)await S.dive(d);
  else if(d.doan||"caunua" in d||"thach" in d)await S.doan(d);
  else if("nguon" in d){const x=$("#ng",tam);if(x){x.open=true;x.scrollIntoView({block:"center",behavior:"smooth"})}}
  else if("quanhtoi" in d)viTri(()=>S.dang==="bando"&&S.veQuanh?.());
  else if(d.khongdi){NH.xongHen(d.khongdi);n.parentElement.remove();$("[data-lenkeo]",tam)?.focus({preventScroll:true})}
  else if("doiy" in d)S.doiY();
  else if("napphieu" in d)S.napPhieu();
  else if("guilai" in d)moiNhom(S.kq,location.hash.slice(2))
  else if("gop" in d){bao(C.doi(K.toi.di)?"Từ giờ điểm của bạn được cộng chung":"Đã rút điểm của bạn, chỉ còn trên máy này");S.veLai?S.veLai():di();$("[data-gop]",tam)?.focus({preventScroll:true})}
  else if(d.xepdi){S.xepDi=d.xepdi;S.xepLai?.()}
  else if(d.gui){const c=await K.cho(d.gui),g=giaCo(c);guiDi(c.t,`${c.t}, ${c.q}${g?`: ${p1(c)===0?"vào cửa miễn phí":L.tien(p1(c))+" "+LOAI[c.l].gon}`:""}. Đi không?`,"cho/"+c.id)}
  else if(d.guiso){const[a,b]=await Promise.all(d.guiso.split("/").map(K.cho));guiDi("So sánh",`${a.t} hay ${b.t}?`,"so/"+d.guiso)}
  else if("vitri" in d)viTri(v=>{S.hoi.o=v;M.chon(S.hoi.l)})
  else if("quan" in d){const q=(S.hoi.l==="gi"?DAO:[S.hoi.l]).flatMap(k=>K.co(k).cho).filter(c=>c.q===d.quan);S.hoi.o=d.quan?{x:q.reduce((s,c)=>s+c.x,0)/q.length,y:q.reduce((s,c)=>s+c.y,0)/q.length}:null;S.hoi.quan=d.quan;M.chon(S.hoi.l)}
  else if("tran" in d){S.hoi.tran=d.tran===""?null:+d.tran;M.chon(S.hoi.l)}
  else if("khac" in d)S.khac();
  else if("gap" in d)S.gap();
  else if("hoilai" in d){const k=S.hoi.l;S.hoi={l:k};M.chon(k)}
  else if("lai" in d)di();
  else if(d.doi){const[k,i]=N.QUA[+d.doi];K.nvDat({...nv(),[k]:i});location.hash="#/nhanvat"}
  else if("khoe" in d)khoe();
  else if("tai" in d)tai(new Blob([K.banSao()],{type:"application/json"}),"di-lan-dau.json");
  else if("xoa" in d){if(d.xoa==="1"){K.xoaHet();C.xoaHet();NH.xoaHet();S.daDi=[];veDen();di();bao("Đã xóa hết")}else{n.dataset.xoa="1";n.textContent="Bấm lần nữa để xóa hẳn"}}
  else if("cai" in d&&!tam.contains(n))cai();
  else if("offline" in d){if(!navigator.serviceWorker?.controller)return bao("Mở lại trang một lần nữa rồi thử nhé");n.disabled=true;n.textContent="Đang tải bản đồ";navigator.serviceWorker.controller.postMessage("tai-ban-do")}
});
document.addEventListener("change",async e=>{if("khu" in(e.target.dataset||{})){const s=e.target;if(s.value==="gan"&&!S.vt){s.value=S.keo.khu;viTri(()=>{S.keo.khu=s.value="gan"})}else S.keo.khu=s.value;return}if("nap" in(e.target.dataset||{})&&e.target.files[0]){try{K.napBanSao(await e.target.files[0].text());await napDaDi();di();bao("Đã nạp lại")}catch{bao("Tệp này không phải bản sao của Đi Lần Đầu")}}});
document.addEventListener("error",e=>{const i=e.target;if(i.tagName!=="IMG")return;
  const am=i.closest(".am"),gd=i.closest(".gando a");if(am){am.closest(".coanh")?.classList.remove("coanh");return am.remove()}
  if(gd){gd.querySelector("small")?.remove();const o=document.createElement("span");o.className="khonganh";o.innerHTML=tem($(".bia")?.dataset.l||"an");return i.replaceWith(o)}
  const h=i.closest(".anhlon");if(!h)return;const bi=h.closest(".bia");if(bi){h.className="anhlon khonganh";h.innerHTML=tem(bi.dataset.l);return}const k=h.closest("[data-l]");if(k){h.className="anhlon khong";h.innerHTML=tem(k.dataset.l)}else h.remove()},true);
addEventListener("hashchange",()=>document.querySelectorAll("dialog[open]").forEach(d=>d.close()));addEventListener("hashchange",()=>{S.truoc=true;di();moBanDo()});
document.addEventListener("keydown",e=>{if(/^Arrow(Left|Right)$/.test(e.key)&&$("[data-gap]"))S.lia?.(e.key==="ArrowLeft"?-1:1);if(e.key==="Escape"&&!bang.open&&location.hash.length>2)location.hash="#/"});
let rs;addEventListener("resize",()=>{clearTimeout(rs);rs=setTimeout(()=>{S.map?.m.resize()},150)});rong.addEventListener("change",()=>di());
// ---- khởi động: giao diện trước, bản đồ sau
C.khiDoi(id=>{const m=$("[data-moi]",tam);if(m&&(!id||m.dataset.moi===id))K.cho(m.dataset.moi).then(c=>m.innerHTML=moiNguoi(c));else if(!id&&LOAI[S.dang])S.veLai?.()});C.song();
S.hoiAnh=Promise.all(["anh","mon","chuoi"].map(t=>fetch(`anh/${t}.json`).then(r=>r.ok?r.json():{}))).then(([a,m,c])=>{S.anh=a;S.mon=m;S.chuoi=c;if(["cho","so","tim"].includes(S.dang)||LOAI[S.dang])S.veLai?.()}).catch(()=>{});
let daMo=false;
async function moBanDo(){if(daMo||S.dang===""||["keo","bakeo","dive"].includes(S.dang)||/^#\/(chon|doan|so$)/.test(location.hash)||S.dang==="nhanvat")return;daMo=true;try{const t=document.createElement("canvas");if(!(t.getContext("webgl2")))throw Error("không có webgl");
  const[{taoBanDo},b,t2]=await Promise.all([import("./bando.js"),K.den(),K.tt()]);
  const m=taoBanDo($("#ban"),{chamCho:async d=>{if(d.id)return location.hash="#/cho/"+d.id;const j=await K.nap(d.l);if(j.cho[d.i])location.hash="#/cho/"+j.cho[d.i].id},
    sanSang:()=>{S.map=m;S.chuot=taoChuot(m,{ban:$("#ban"),tam,ve:c=>{const a=hinhThe(c);return`${a?`<div class="am">${a}</div>`:""}${ve(c)}`},tim:async p=>{const l=p.l||MA.find(k=>K.co(k)?.theo.has(p.id));if(!l)return null;const j=K.co(l)||await K.nap(l).catch(()=>null);return j?.theo.get(p.id)||null}});if(location.search.includes("dbg"))window.__m=m.m,window.__pho=m.pho.S,window.__phoDu=m.pho.du,window.__phoXem=m.pho.xem; // cho bài kiểm tra
    m.den(L.docDen(b,t2.khung,MA));$("#ban").classList.add("len");if(S.cho){mapLam(S.cho);S.cho=null}napDaDi();if(S.vt)m.toiDay(S.vt);document.documentElement.dataset.ban="1"}})}catch(e){console.warn("Không vẽ được bản đồ:",e.message);document.documentElement.dataset.ban="0"}}
await di();moBanDo();
// Có bản mới: chưa bấm gì thì đổi ngay, đang dùng dở thì mời bấm, không bấm thì đổi lúc rời trang. Không thì lần mở đầu sau mỗi lần cập nhật vẫn chạy bản cũ.
if(navigator.serviceWorker?.controller){let dung=false,moi=false;addEventListener("pointerdown",()=>dung=true,{once:true,capture:true});addEventListener("keydown",()=>dung=true,{once:true,capture:true});
  navigator.serviceWorker.addEventListener("controllerchange",()=>{if(moi)return;moi=true;if(!dung)return location.reload();bao("Vừa có giá và ảnh mới","Cập nhật",()=>location.reload(),20000);addEventListener("visibilitychange",()=>{if(document.hidden)location.reload()},{once:true})})}
if("serviceWorker" in navigator&&location.protocol==="https:"||location.hostname==="localhost"&&location.search.includes("sw"))navigator.serviceWorker?.register("sw.js").then(()=>navigator.serviceWorker.addEventListener("message",e=>{const n=$("[data-offline]");if(!n)return;if(e.data==="xong"){n.textContent="Đã tải bản đồ vào máy";bao("Mất mạng vẫn mở được bản đồ")}else if(e.data==="loi"){n.disabled=false;n.textContent="Tải chưa được, bấm để thử lại"}})).catch(()=>{});
if(CAUHINH.demNguoiXem){const s=document.createElement("script");s.async=true;s.dataset.goatcounter=`https://${CAUHINH.demNguoiXem}.goatcounter.com/count`;s.src="https://gc.zgo.at/count.js";document.body.append(s)}
