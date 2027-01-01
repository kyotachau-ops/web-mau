// Toàn bộ phép tính. Không đụng tới màn hình, nên kiểm tra được bằng node --test.
export const kd=s=>(s||"").toLowerCase().replace(/đ/g,"d").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/\s+/g," ").trim();
export const tien=n=>Math.round(n).toLocaleString("de-DE")+"đ";
export function gon(n){if(n===0)return"0đ";if(n>=1e6){const t=Math.round(n/1e4)/100;return String(t).replace(".",",")+"tr"}return Math.round(n/1e3)+"k"}
const KX=111.32*Math.cos(10.79*Math.PI/180),KY=110.57;
export const xa=(a,b)=>Math.hypot((a.x-b.x)*KX,(a.y-b.y)*KY);
export const km=d=>d<1?Math.max(50,Math.round(d*20)*50)+" m":(d<10?(Math.round(d*10)/10).toString().replace(".",","):Math.round(d))+" km";
export const cuoiTuan=d=>[0,5,6].includes(d.getDay()); // rạp và chỗ chơi tính giá cuối tuần từ thứ Sáu
// Giá một đơn vị vào ngày thường hay cuối tuần. Trả null khi chưa có giá, không bao giờ đoán.
export function donGia(g,ct){if(!g||g.gia==null)return null;return ct&&g.gia2!=null?g.gia2:g.gia}
// Rạp chỉ công bố giá ngày thường: cuối tuần chắc chắn cao hơn mà không biết bao nhiêu.
export const thieuCT=(loai,g)=>loai==="phim"&&!!g&&g.gia!=null&&g.gia2==null;
// So hai chỗ thì phải cùng loại ngày. Một bên thiếu giá cuối tuần thì so bằng giá ngày thường.
export const ctChung=(loai,a,b,ct)=>ct&&!thieuCT(loai,a)&&!thieuCT(loai,b);
// Tổng tiền tập n tháng: cách mua rẻ nhất từ các gói có thật, được mua dư tháng.
export function tongGym(goi,n){
  if(!goi?.length)return null;const T=Array(n+1).fill(Infinity),V=Array(n+1).fill(null);T[0]=0;
  for(let i=1;i<=n;i++)for(const[m,p]of goi){const c=T[Math.max(0,i-m)]+p;if(c<T[i]){T[i]=c;V[i]=[m,p]}}
  if(!isFinite(T[n]))return null;const mua=[];for(let i=n;i>0;i-=V[i][0])mua.push(V[i][0]);return{tong:T[n],mua,thang:mua.reduce((a,b)=>a+b,0)}
}
// Tổng tiền mang theo. sl: số người (hoặc số tháng với gym)
export function tong(loai,c,g,sl,ct){
  if(!g||g.gia==null)return null;
  if(loai==="gym"){const t=tongGym(c.goi,sl);return t?t.tong:null}
  if(loai==="hoc")return g.tong*sl;
  return donGia(g,ct)*sl;
}
// So hai chỗ cùng loại. Trả về chỗ rẻ hơn và chênh lệch, hoặc null khi thiếu giá.
export function chenh(a,b){if(a==null||b==null)return null;return a===b?{re:-1,lech:0}:{re:a<b?0:1,lech:Math.abs(a-b)}}
const co=(c,gia)=>c.g!=null&&gia[c.g].gia!=null; // có bản ghi giá mà chưa có số thì vẫn là chưa có giá
// Ăn uống có hai kiểu giá: "buf" là buffet, "mon" là một phần ăn. Chưa có giá thì chưa biết kiểu nào.
export const kieu=(c,gia)=>c.g==null||gia[c.g].gia==null?"":gia[c.g].buffet?"buf":"mon";
// Quán nhỏ: bán theo phần, không phải gà rán, mì cay, burger, và không quá hai chỗ cùng tên. Trả về tập các chỗ đó.
const CHUOI=new Set(["gà rán","mì cay","burger"]);
export function quanNho(ds,gia){const d={};ds.forEach(c=>d[c.t]=(d[c.t]||0)+1);return new Set(ds.filter(c=>kieu(c,gia)==="mon"&&!CHUOI.has(c.nhan)&&d[c.t]<3))}
// Ảnh minh họa món: mỗi chỗ luôn giữ một tấm, chia theo mã chỗ. Không có ảnh đúng món thì không có ảnh.
export function anhMon(c,gia,kho){const k=c.l==="cafe"?co(c,gia)&&kho?.["cà phê"]:kieu(c,gia)==="mon"&&kho?.[c.nhan];return giu(c,k)}
const giu=(c,k)=>k?.length?k[[...c.id].reduce((a,x)=>(a*31+x.charCodeAt())>>>0,7)%k.length]:null;
// Chọn hình cho một chỗ: ảnh chụp đúng chỗ đó, rồi ảnh của chuỗi, rồi ảnh minh họa món. loai cho biết là hình kiểu nào để ghi đúng lời.
export function hinh(c,gia,{anh,chuoi,mon}={}){
  if(c.yt)return{loai:"dung",yt:c.yt,au:c.nhom||""};if(anh?.[c.id])return{loai:"dung",...anh[c.id]};
  const k=giu(c,chuoi?.[c.nhom||c.t]);if(k)return{loai:"chuoi",...k};
  const m=c.l==="an"||c.l==="cafe"?anhMon(c,gia,mon):null;return m?{loai:"mon",...m}:null}
export function loiAnh(a){const ai=a.yt?`kênh ${a.au} trên YouTube`:[a.au,a.nam,a.lic].filter(Boolean).join(", ");
  return a.loai==="dung"?"Ảnh: "+ai:a.loai==="chuoi"?`Ảnh của chuỗi${a.noi?`, chụp ở ${a.noi}`:""}, không phải tại đây. ${a.yt?"K"+ai.slice(1):ai}`:"Ảnh minh họa, không chụp tại quán. "+ai}
export function loc(ds,gia,{o,coGia,nhan,kieu:kl,q,vt,xep,diem,nho,truoc}={}){
  const k=kd(q);let r=ds.filter(c=>(!coGia||co(c,gia))&&(!nhan||c.nhan===nhan)&&(!kl||kieu(c,gia)===kl)&&(!nho||truoc?.has(c))&&(!o||c.q===o)&&(!k||khop(c,k)));
  const p=c=>co(c,gia)?gia[c.g].gia:Infinity,d=c=>vt?xa(c,vt):0;
  if(xep==="re")r=[...r].sort((a,b)=>p(a)-p(b)||d(a)-d(b)||a.t.localeCompare(b.t,"vi"));
  else if(xep==="diem"){const s=new Map(r.map(c=>[c,diemChung(diem(c.id))??-1]));r=[...r].sort((a,b)=>s.get(b)-s.get(a)||d(a)-d(b)||p(a)-p(b))}
  else if(!vt){const n={},t=new Map(r.map(c=>{const k=truoc?.has(c)?"món "+c.nhan:c.nhom||c.t;return[c,n[k]=(n[k]??-1)+1]})),h=c=>+!!truoc?.has(c),m=c=>h(c)?n["món "+c.nhan]:0;r=[...r].sort((a,b)=>co(b,gia)-co(a,gia)||h(b)-h(a)||t.get(a)-t.get(b)||m(b)-m(a))} // quán nhỏ lên đầu, xen kẽ từng món, món nhiều quán đi trước; sau đó mỗi chuỗi một chi nhánh, cho dễ so
  else r=[...r].sort((a,b)=>d(a)-d(b));
  return r;
}
export function khop(c,k){const s=c._k||(c._k=kd(c.t+" "+(c.d||"")+" "+c.q+" "+(c.nhan||"")+(c._kieu==="buf"?" buffet":c._kieu==="mon"?" mon binh dan":"")));return k.split(" ").every(w=>s.includes(w))}
// Tìm: hiểu "q1", "dưới 300k", "rẻ", tên loại. Không có đúng tên thì tìm tên gần giống và báo là gần giống (r.gan).
const LOAI_TU=[["phim",/\b(xem phim|rap phim|rap chieu phim|phim|rap)\b/],["cafe",/\b(quan ca phe|ca phe|cafe|coffee|coffe|cf)\b/],["gym",/\b(phong gym|tap gym|gym|jym|gim)\b/],["hoc",/\b(hoc tieng|trung tam ngoai ngu|ngoai ngu)\b/],["choi",/\b(vui choi|cho choi|di choi)\b/],["an",/\b(quan an|an uong|nha hang)\b/]];
const DEM_TU=new Set("o tai gan day toi cho quan re nhat ngon tim gia mot".split(" "));
function lechChu(a,b,m){if(Math.abs(a.length-b.length)>m)return m+1;let t=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const u=[i];for(let j=1;j<=b.length;j++)u[j]=Math.min(t[j]+1,u[j-1]+1,t[j-1]+(a[i-1]!==b[j-1]));t=u}return t[b.length]}
export function tim(ds,q,n=30){let k=kd(q),o=null,tran=null;if(k.length<2)return[];
  k=k.replace(/\b(?:q|quan)[. ]?(\d{1,2})\b/,(_,s)=>{o="Quận "+ +s;return" "}).replace(/\b(?:duoi|toi da|khong qua)\s*(\d+(?:[.,]\d+)?)\s*(k|nghin|ngan|tr|trieu)?(?![\w.])/,(_,s,d)=>{tran=/^tr/.test(d||"")?+s.replace(",",".")*1e6:d?+s.replace(/[.,]/g,"")*1e3:+s.replace(/[.,]/g,"")*(+s.replace(/[.,]/g,"")<1e3?1e3:1);return" "}).replace(/\s+/g," ").trim();
  const re=/\bre\b/.test(k),nen=ds.filter(c=>(!o||c.q===o)&&(tran==null||c._s!=null&&c._s<=tran));
  // Cùng mức khớp thì mỗi chuỗi một chi nhánh trước, để "gà rán" không ra toàn một hãng
  const luot={};const xep=(r,k)=>r.map(c=>{const t=kd(c.t);return[c,(!k||t===k?0:t.startsWith(k)||c.g!=null&&c._kieu==="mon"&&kd(c.nhan)===k?1:t.includes(k)?2:3)+(c.g==null?.5:0),luot[c.t]=(luot[c.t]??-1)+1]}).sort((a,b)=>a[1]-b[1]||(tran!=null?a[0]._s-b[0]._s:0)||a[2]-b[2]).slice(0,n).map(a=>a[0]);
  let r=k||o||tran!=null?nen.filter(c=>!k||khop(c,k)):[];if(r.length)return xep(r,k);
  let l=null,m=k;for(const[x,y]of LOAI_TU)if(y.test(m)){l=x;m=m.replace(y," ");break}
  const tu=m.split(" ").filter(w=>w&&!DEM_TU.has(w));
  r=nen.filter(c=>(!l||c.l===l)&&(!tu.length||khop(c,tu.join(" "))));if((l||tu.length)&&r.length)return re||tran!=null||!tu.length?[...r].sort((a,b)=>(a._s??1/0)-(b._s??1/0)).slice(0,n):xep(r,tu.join(" "));
  if(!tu.some(w=>w.length>4))return[];
  const g=[];for(const c of nen){if(l&&c.l!==l)continue;const ten=c._t||(c._t=kd(c.t).split(/[^a-z0-9]+/));let d=0;for(const w of tu){if(khop(c,w))continue;const mx=w.length>=7?2:w.length>4?1:0;const e=mx?Math.min(...ten.map(x=>x.length>3?lechChu(w,x,mx):9)):9;if(e>mx){d=1/0;break}d+=e}if(d<1/0)g.push([c,d+(c.g==null?.5:0)])}
  const kq=g.sort((a,b)=>a[1]-b[1]).slice(0,n).map(a=>a[0]);kq.gan=true;return kq}
// "Chọn giúp tôi": chỉ xét chỗ có giá, trong túi tiền. Mở vòng tìm dần tới khi có ít nhất 3 lựa chọn.
export function chon(ds,gia,{vt,tran,ct,n=5}){
  const p=c=>donGia(gia[c.g],ct),u=ds.filter(c=>co(c,gia)&&!(ct&&thieuCT(c.l,gia[c.g]))&&(tran==null||p(c)<=tran));if(!u.length)return{ds:[],vong:null};
  let vong=null,r=u;if(vt)for(const v of[2,4,8,50]){r=u.filter(c=>xa(c,vt)<=v);vong=v;if(r.length>=3||v===50)break}
  const ps=r.map(p),lo=Math.min(...ps),hi=Math.max(...ps),D=vong||1;
  const diem=c=>(gia[c.g].tu?.15:0)+(hi>lo?(p(c)-lo)/(hi-lo):0)*1.1+(vt?xa(c,vt)/D:0);
  const s=[...r].sort((a,b)=>diem(a)-diem(b)||a.t.localeCompare(b.t,"vi")),out=[],ten=new Set();
  for(const c of s){const t=c.nhom||c.t;if(ten.has(t))continue;ten.add(t);out.push(c);if(out.length===n)break}
  return{ds:out,vong,xet:r.length,re:lo};
}
export function viSao(c,g,{vt,ct,vong,xet,re},dem){
  const p=donGia(g,ct),d=vt?xa(c,vt):null;
  if(p===re&&g.tu&&xet>1)return `Giá khởi điểm thấp nhất trong ${xet} ${dem}${vong&&vong<50?` quanh ${vong} km`:""}${d!=null?`, cách ${km(d)}`:""}.`;
  if(p===re&&xet>1)return `${p===0?"Vào cửa tự do":"Rẻ nhất"} trong ${xet} ${dem} có giá${vong&&vong<50?` quanh ${vong} km`:""}${d!=null?`, cách ${km(d)}`:""}.`;
  if(d!=null)return `Cách ${km(d)}, hơn chỗ rẻ nhất ${tien(p-re)}.`;
  return `Hơn chỗ rẻ nhất ${tien(p-re)}, trong ${xet} ${dem} có giá.`;
}
// Giá này rẻ hay đắt so với cả loại: "phi", "re", "dat" hoặc "" khi ở khoảng giữa
export function mucGia(c,ds,gia,ct){const p=donGia(gia[c.g],ct);if(p==null)return"";if(p===0)return"phi";const v=ds.filter(x=>co(x,gia)).map(x=>donGia(gia[x.g],ct)).sort((a,b)=>a-b),n=v.length,giua=v[n>>1];if(n<4)return"";
  return p<giua&&v.filter(x=>x<p).length/n<.25?"re":p>giua&&v.filter(x=>x>p).length/n<.15?"dat":""}
// Ba nấc túi tiền lấy từ giá thật, bỏ nấc trùng
export function nacTien(gia,ds,ct){const v=[...new Set(ds.filter(c=>co(c,gia)).map(c=>donGia(gia[c.g],ct)))].sort((a,b)=>a-b);if(v.length<3)return v.slice(0,-1);const t=[v[Math.floor((v.length-1)*.25)],v[Math.floor((v.length-1)*.6)]];return[...new Set(t)].filter(x=>x<v.at(-1))}
export const soNgay=(ngay,nay=new Date())=>Math.floor((nay-new Date(ngay+"T00:00:00+07:00"))/864e5);
const noi=c=>[c.t,c.d,c.q,"TP.HCM"].filter(Boolean).join(", ");
export const chiDuong=c=>"https://www.google.com/maps/dir/?api=1&destination="+encodeURIComponent(noi(c));
export const xemGoogle=c=>"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(noi(c));
// Chỗ đáng đi lại lên trước, chưa chấm đứng giữa "cũng được" và "thôi khỏi", cùng điểm thì mới đi lên trước
export const xepDiem=(ds,diem)=>ds.map((c,i)=>[c,diem(c.id)||1.5,i]).sort((a,b)=>b[1]-a[1]||b[2]-a[2]).map(x=>x[0]);
// Điểm chung t=[thôi khỏi, cũng được, đi lại liền]. Dưới 5 người thì chưa xếp hạng.
// Cộng sẵn 5 phiếu ở mức giữa, để chỗ 5 người khen không vượt chỗ 95 trên 100 người khen.
export const DU=5;
export const soCham=t=>t?t[0]+t[1]+t[2]:0;
export const diemChung=t=>soCham(t)<DU?null:(t[2]+t[1]/2+DU/2)/(soCham(t)+DU);
export const diLai=t=>Math.round(t[2]/soCham(t)*100);
export function docDen(buf,khung,MA){const v=new DataView(buf),n=buf.byteLength/6,o=[],dem={};for(let i=0;i<n;i++){const l=MA[v.getUint8(i*6+4)];dem[l]=(dem[l]??-1)+1;o.push({l,i:dem[l],co:v.getUint8(i*6+5),x:khung[0]+v.getUint16(i*6,true)/65535*(khung[2]-khung[0]),y:khung[1]+v.getUint16(i*6+2,true)/65535*(khung[3]-khung[1])})}return o}
// ---- lên kèo: một chỗ chơi hoặc rạp, một quán ăn, một quán cà phê. Hai chặng liền nhau không quá 2 km, tổng không quá b.
export const KEO_KM=2;
export const tongKeo=(k,gia,ct)=>k.reduce((s,c)=>s+donGia(gia[c.l][c.g],ct),0);
// Đoán bên nào rẻ hơn: hai chỗ cùng loại (ăn uống thì cùng món), giá đều chắc chắn, chênh từ 15% trở lên.
export function capDuoc(a,b,ga,gb,ct){if(!a||!b||a.l!==b.l||ga?.gia==null||gb?.gia==null||ga.tu||gb.tu||(a.nhom||a.t)===(b.nhom||b.t))return false;
  if(a.l==="an"&&(!!ga.buffet!==!!gb.buffet||!ga.buffet&&a.nhan!==b.nhan))return false;const c=ctChung(a.l,ga,gb,ct),x=donGia(ga,c),y=donGia(gb,c);return Math.abs(x-y)>=Math.max(x,y)*.15&&x!==y}
export function capNgau(J,{ct,cu=new Set,ngau=Math.random}={}){const chon=d=>d[Math.floor(ngau()*d.length)];
  for(let lan=0;lan<300;lan++){const l=chon(["an","an","an","choi","choi","phim","phim","cafe"]),{cho,gia}=J[l],ds=J[l].doan||(J[l].doan=cho.filter(c=>co(c,gia)&&!gia[c.g].tu)),a=chon(ds);if(!a)continue;
    const ga=gia[a.g],b=chon(ds.filter(b=>capDuoc(a,b,ga,gia[b.g],ct)));if(b&&(lan>200||!cu.has(a.t+b.t)&&!cu.has(b.t+a.t)))return[a,b]}
  return null}
// J: {an,cafe,choi,phim} mỗi loại {cho,gia}. o: điểm muốn đi quanh. giu: ba ô, ô trống là chỗ cần tìm mới. bo: không được chọn. cu: vừa hiện, nên tránh. hop: chỗ ưu tiên.
export function ghepKeo(J,{b,ct,o,giu=[],bo=new Set,cu=new Set,hop=new Set,ngau=Math.random}){
  const gia={},gc=new Map,cua=l=>{gia[l]=J[l].gia;return J[l].cho.filter(c=>{if(!co(c,J[l].gia)||ct&&thieuCT(l,J[l].gia[c.g])||bo.has(c.id))return false;const p=donGia(J[l].gia[c.g],ct);gc.set(c,p);return p<=b})};
  const nhom=[cua("choi"),cua("phim")],an=cua("an"),cf=cua("cafe"),lay=a=>a[Math.floor(ngau()*a.length)],gan=(ds,x,con,r)=>ds.filter(c=>gc.get(c)<=con&&xa(c,x)<=r);
  for(const c of giu)if(c&&!gc.has(c)){const p=donGia(gia[c.l]?.[c.g],ct);if(p==null)return null;gc.set(c,p)}
  const dang=giu.some(Boolean);
  // Đổi một vé mà trong 2 km hết chỗ thì tìm xa hơn, vì quãng đường luôn ghi trên màn
  for(const [vong,xaNhat] of dang?[[99,KEO_KM],[99,5],[99,8]]:o?[[3,KEO_KM],[6,KEO_KM],[12,KEO_KM],[99,KEO_KM]]:[[99,KEO_KM]]){
    const V=(giu[0]?[[giu[0]]]:nhom.map(d=>d.filter(c=>(!o||dang||xa(c,o)<=vong)&&(!giu[1]||xa(c,giu[1])<=xaNhat)))).filter(d=>d.length);if(!V.length)continue;
    let tot=null,dm=-1/0;
    for(let i=0;i<140;i++){const v=lay(V.length>1&&ngau()<.6?V[0]:V.at(-1)),conA=b-gc.get(v);if(conA<0)continue;
      const A=giu[1]?[giu[1]]:gan(an,v,conA,xaNhat).filter(c=>!giu[2]||xa(c,giu[2])<=xaNhat);if(!A.length)continue;const a=lay(A),conC=conA-gc.get(a);if(conC<0)continue;
      const D=giu[2]?[giu[2]]:gan(cf,a,conC,xaNhat);if(!D.length)continue;const c=lay(D),t=gc.get(v)+gc.get(a)+gc.get(c);if(t>b)continue;
      const d=t/b+(hop.has(v)?.25:0)+(hop.has(a)?.3:0)-(xa(v,a)+xa(a,c))*.12-[v,a,c].filter(x=>cu.has(x.id)).length*.5+ngau()*.4;if(d>dm){dm=d;tot=[v,a,c]}}
    if(tot)return tot}
  return null}
export const chiDuongKeo=k=>"https://www.google.com/maps/dir/?api=1&destination="+encodeURIComponent(noi(k.at(-1)))+"&waypoints="+encodeURIComponent(k.slice(0,-1).map(noi).join("|"));
export function docKeo(ids,n,b){const m=/^([vp][0-9a-f]{7})-(a[0-9a-f]{7})-(c[0-9a-f]{7})$/.exec(ids||"");if(!m)return null;const s=+n,t=+b;return{id:m.slice(1),n:Number.isInteger(s)&&s>0&&s<=20?s:2,b:Number.isInteger(t)&&t>=1e4&&t<=1e7?t:null}}
