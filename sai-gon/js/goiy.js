// Gợi ý: ghép kèo nhiều kiểu theo buổi trong ngày, tìm chỗ thay cho một chặng, và dải gợi ý ở trang chủ. Chỉ tính toán.
// Chống lặp bằng ba cách: chọn nhóm món hoặc hãng trước rồi mới chọn chỗ, nhớ những chỗ vừa hiện, và ba kèo ra cùng lúc phải khác nhau.
import {co,donGia,thieuCT,xa} from "./logic.js";
import {docGio} from "./gio.js";
export const LOAICHU={a:"an",c:"cafe",v:"choi",p:"phim"};
const H=60,KHUON={
  sang:"cva avc av vc vva ac acv cpa ap",trua:"apc avc ap ac avv acp",chieu:"cva pa vac pac cpa vca vva",toi:"avc ap ac apc av vac acp"};
export const BUOI={sang:{ten:"Sáng",luc:8*H},trua:{ten:"Trưa",luc:11.5*H},chieu:{ten:"Chiều",luc:14.5*H},toi:{ten:"Tối",luc:18.5*H}};
// Khuya thì gợi ý cho sáng mai
export const buoiNay=p=>p<4*H?"sang":p<10*H?"sang":p<14*H?"trua":p<17*H?"chieu":p<22*H?"toi":"sang";
export const daQua=(b,p)=>{const ds=Object.keys(BUOI),n=buoiNay(p);return p>=22*H||ds.indexOf(b)<ds.indexOf(n)}; // buổi này hôm nay đã qua, tức là nói về ngày mai
export const KIEUKEO={"":{ten:"Gì cũng được"},an:{ten:"Ăn là chính",khuon:"ac aac aa"},phim:{ten:"Có phim",khuon:"p"},choi:{ten:"Có chỗ chơi",khuon:"v"},free:{ten:"Khỏi mua vé",khuon:"v"}};
// Giờ thường gặp, chỉ để khỏi gợi ý bảo tàng lúc 8 giờ tối. Chỗ nào có giờ thật thì dùng giờ thật. Không hiện ra màn hình.
const THUONG={"bảo tàng":[8,16],"di tích":[8,16],"công viên":[8,16],"công viên nước":[9,15],"sân khấu":[18,21],"ngắm cảnh":[10,21],"vận động":[10,21],"giải mã":[10,21],"dạo bộ":[5,21.5]};
export function moLuc(c,p){p%=1440;const g=docGio(c.mo);if(g)return g.some(([a,b])=>[p,p+1440].some(q=>q>=a&&q<b-30));
  const k=c.l==="choi"?THUONG[c.nhan]:c.l==="phim"?[9,22]:c.l==="cafe"?[7,22]:c._kieu==="buf"?[11,21]:[6.5,21];return!k||p>=k[0]*H&&p<=k[1]*H}
export const nhomCua=c=>c.l+":"+(c.l==="an"||c.l==="choi"?c.nhan||"khác":c.nhom||c.t);
const hang=c=>c.l==="choi"?c.id:c.nhom||c.t,sotay=s=>Math.exp(.35*Math.max(-4,Math.min(4,s||0)));
function boc(ds,w,ngau){let t=0;const q=ds.map(x=>t+=Math.max(0,w(x))),r=ngau()*t;return t?ds[q.findIndex(x=>x>r)]:undefined}
// Chọn món hoặc hãng trước, rồi mới tới chỗ, để hãng có 200 chi nhánh không chiếm hết lượt
function chonDeu(ds,{gu,cu,hop,ngau}){const m=new Map;for(const c of ds){const k=c.l==="an"?nhomCua(c):c.l+hang(c);m.has(k)?m.get(k).push(c):m.set(k,[c])}
  const n=boc([...m.values()],a=>a.length**.3*sotay(gu[nhomCua(a[0])])*(.25+a.filter(c=>!cu.has(c.id)).length/a.length),ngau);return n&&boc(n,c=>(cu.has(c.id)?.08:1)*(hop.has(c.id)?1.8:1),ngau)}
const mac=o=>({gu:{},cu:new Set,hop:new Set,bo:new Set,ngau:Math.random,...o});
function kho(J,{b=Infinity,ct,bo}){const gia=new Map,K={};for(const[k,l]of Object.entries(LOAICHU))K[k]=J[l].cho.filter(c=>{if(bo.has(c.id)||!co(c,J[l].gia)||ct&&thieuCT(l,J[l].gia[c.g]))return false;const p=donGia(J[l].gia[c.g],ct);gia.set(c,p);return p<=b});return{K,gia}}
export const duongDai=k=>k.slice(1).reduce((s,c,i)=>s+xa(k[i],c),0);
// Ba kèo: o là điểm muốn đi quanh, buoi là buổi đi, kieu là khóa của KIEUKEO
export function baKeo(J,o){o=mac(o);const{b,buoi,kieu="",ngau,cu,gu,hop}=o,{K,gia}=kho(J,o),t0=BUOI[buoi].luc,kk=KIEUKEO[kieu]||KIEUKEO[""];
  let kh=KHUON[buoi].split(" ");if(kieu==="an")kh=kk.khuon.split(" ");else if(kk.khuon)kh=kh.filter(x=>x.includes(kk.khuon));
  if(kieu==="free")K.v=K.v.filter(c=>gia.get(c)===0);
  for(const[vong,r]of o.o?[[3,2],[6,2],[12,2],[99,2],[99,5]]:[[99,2],[99,5]]){const ra=[],co1=new Set;
    for(let i=0;i<260&&ra.length<90;i++){const s=kh[Math.floor(ngau()*kh.length)],k=[];let con=b;
      for(let j=0;j<s.length;j++){const p=t0+j*100,tr=k.at(-1),ds=K[s[j]].filter(c=>gia.get(c)<=con&&(tr?xa(c,tr)<=r:!o.o||xa(c,o.o)<=vong)&&!k.some(x=>x===c||x.l===c.l&&(hang(x)===hang(c)||c.l==="an"&&x.nhan===c.nhan))&&(s!=="aac"&&s!=="aa"||c._kieu!=="buf")&&moLuc(c,p));
        const c=ds.length&&chonDeu(ds,o);if(!c)break;k.push(c);con-=gia.get(c)}
      if(k.length<s.length)continue;const ma=k.map(c=>c.id).join("-");if(co1.has(ma))continue;co1.add(ma);
      const tong=b-con;ra.push({k,s,tong,km:duongDai(k),d:Math.min(1,tong/b)*.5-duongDai(k)*.1+k.length*.12+k.reduce((a,c)=>a+Math.max(-1,Math.min(1,(gu[nhomCua(c)]||0)*.15))+(hop.has(c.id)?.15:0)-(cu.has(c.id)?.35:0),0)+ngau()*.5})}
    const chon=[];while(chon.length<3&&ra.length){let tot,dm=-1/0;for(const x of ra){let d=x.d;for(const y of chon){if(x.s===y.s)d-=.6;const ny=new Set(y.k.map(nhomCua)),iy=new Set(y.k.map(hang));for(const c of x.k){if(iy.has(hang(c)))d-=1.6;if(c.l!=="phim"&&ny.has(nhomCua(c)))d-=.7}}if(d>dm){dm=d;tot=x}}
      chon.push(tot);ra.splice(ra.indexOf(tot),1);const dung=new Set(chon.flatMap(x=>x.k));for(let i=ra.length;i--;)if(ra[i].k.some(c=>dung.has(c)))ra.splice(i,1)}
    if(chon.length===3||chon.length&&vong===99&&r===5)return nhan(chon,gu);}
  return[]}
// Nhãn chỉ ghi điều đúng thật: nhẹ ví nhất, gần nhau nhất, hoặc món bạn hay chọn
export const thich=(c,gu)=>(gu[nhomCua(c)]||0)>=2;
export function nhan(ds,gu={}){const re=ds.reduce((a,x)=>x.tong<a.tong?x:a),gan=ds.reduce((a,x)=>x.km<a.km?x:a);
  return ds.map(x=>({...x,nhan:ds.length>1&&x===re?"Nhẹ ví nhất":ds.length>1&&x===gan?"Gần nhau nhất":""})).map(x=>{const c=x.k.find(c=>thich(c,gu));return c?{...x,vi:tenGon(c)}:x})}
const TENGON={"giải mã":"chơi giải mã","chay":"món chay","di tích":"tham quan","sân khấu":"xem diễn"};
export const tenGon=c=>c.l==="phim"?"xem phim":c.l==="cafe"?"cà phê":TENGON[c.nhan]||c.nhan||(c.l==="an"?"ăn":"chơi");
export function tenKeo(k){const t=k.map(tenGon).join(k.length===2?" rồi ":", ");return t[0].toUpperCase()+t.slice(1)}
// Chỗ thay cho chặng i của kèo k (i bằng độ dài thì là thêm chặng mới), cùng một loại l, trong tầm tiền còn lại
export function thayThe(J,k,i,l,o){o=mac({n:8,...o});const giu=k.filter((_,j)=>j!==i),{K,gia}=kho(J,{...o,b:Infinity}),ke=[k[i-1],k[i+1]].filter(Boolean),con=(o.b??Infinity)-giu.reduce((s,c)=>s+donGia(J[c.l].gia[c.g],o.ct),0),cam=new Set(k.map(c=>c.id));
  const ds=K[Object.keys(LOAICHU).find(x=>LOAICHU[x]===l)].filter(c=>!cam.has(c.id)&&gia.get(c)<=con),d=c=>ke.length?Math.max(...ke.map(x=>xa(x,c))):0;
  for(const r of[2,5,8,99]){const gan=ds.filter(c=>d(c)<=r);if(gan.length<Math.min(6,ds.length)&&r<99)continue;
    const con2=[...gan],ra=[],dem={};while(ra.length<o.n&&con2.length){const g=con2.filter(c=>!dem[hang(c)]),c=chonDeu(g.length?g:con2,o);if(!c)break;dem[hang(c)]=1;ra.push(c);con2.splice(con2.indexOf(c),1)}
    return ra.sort((a,b)=>(thich(b,o.gu)-thich(a,o.gu))||d(a)-d(b))}
  return[]}
// Dải gợi ý ở trang chủ: việc là an, choi, cafe hoặc free
export const VIEC={an:{ten:"Ăn gì",l:["an"]},choi:{ten:"Đi đâu",l:["choi","phim"]},cafe:{ten:"Uống gì",l:["cafe"]},free:{ten:"Khỏi mua vé",l:["choi"]}};
export function goiY(J,viec,o){o=mac({n:10,...o});const{K,gia}=kho(J,o),v=VIEC[viec],p=o.phut??BUOI[o.buoi].luc;let ds=Object.entries(LOAICHU).filter(([,l])=>v.l.includes(l)).flatMap(([k])=>K[k]).filter(c=>(viec!=="free"||gia.get(c)===0)&&moLuc(c,p)&&(!o.loc||o.loc(c)));
  if(o.o){const g=ds.filter(c=>xa(c,o.o)<=4);if(g.length>=o.n)ds=g}
  const ra=[],dem={},nh={};while(ra.length<o.n&&ds.length){let g=ds.filter(c=>!dem[hang(c)]&&(viec!=="an"||!nh[c.nhan]));if(!g.length)g=ds.filter(c=>!dem[hang(c)]);if(!g.length&&viec!=="cafe")break;const c=chonDeu(g.length?g:ds,o);if(!c)break;dem[hang(c)]=1;nh[c.nhan]=1;ra.push(c);ds=ds.filter(x=>x!==c)}
  return ra}
