// Bình chọn nhóm: mỗi kèo có một phòng riêng, ai có đường dẫn thì bấm được. Không tên, chỉ có khuôn mặt nhân vật.
// Trên máy: p[phòng]={k: khóa riêng của phòng này, keo, n, luc, v}. nv: dáng tạm cho người chưa tạo nhân vật.
import * as C from "./chung.js";
import {MAC,sach,ngau} from "./nhanvat.js";
const K="dilandau.saigon.nhom",COT=Object.keys(MAC),doc=()=>{try{const d=JSON.parse(localStorage[K]||"{}");return{nv:d.nv||null,p:d.p&&typeof d.p==="object"?d.p:{},h:d.h&&typeof d.h==="object"?d.h:{}}}catch{return{nv:null,p:{},h:{}}}};
let g=doc();const ghi=()=>{try{localStorage[K]=JSON.stringify(g)}catch{}};
const hex=n=>[...crypto.getRandomValues(new Uint8Array(n))].map(x=>x.toString(16).padStart(2,"0")).join("");
export const laPhong=r=>/^[0-9a-f]{16}$/.test(r||"");
export const goiNv=o=>COT.map(k=>o[k]).join(",");
export const moNv=s=>{const a=String(s).split(",").map(Number);return sach(Object.fromEntries(COT.map((k,i)=>[k,a[i]])))};
export const dang=nv=>sach(nv||g.nv||(ghiNv(),g.nv));
function ghiNv(){g.nv={...ngau({"*":0}),ban:0,cam:0};ghi()}
export const daVao=r=>!!g.p[r];
export function vao(r,keo,n){if(!g.p[r]){g.p[r]={k:hex(16),keo,n,luc:Date.now()};const ds=Object.entries(g.p).sort((a,b)=>b[1].luc-a[1].luc).slice(0,30);g.p=Object.fromEntries(ds);ghi()}return r}
// Rủ lại đúng kèo cũ thì dùng lại phòng cũ, để phiếu không bị chia đôi
export const phongCua=(keo,n)=>Object.entries(g.p).find(([,x])=>x.keo===keo&&x.n===n&&Date.now()-x.luc<10*864e5)?.[0]||vao(hex(8),keo,n);
export const xem=(r,keo)=>C.goi("/nhom",{r,keo,may:g.p[r]?.k}).then(x=>x.ds);
export const bau=(r,keo,v,nv)=>C.goi("/nhom",{r,keo,may:g.p[r].k,v,nv:goiNv(dang(nv))}).then(x=>x.ds);
export function xoaHet(){for(const[r,x]of Object.entries(g.p))C.goi("/nhom",{r,keo:x.keo,may:x.k,v:0}).catch(()=>{});g={nv:null,p:{},h:{}};try{localStorage.removeItem(K)}catch{}}
// Kèo định đi, để hôm sau hỏi lại giá. h[kèo]= lúc hẹn, hoặc -1 khi đã hỏi xong hay không đi
export const hen=keo=>{if(!g.h[keo]){g.h[keo]=Date.now();g.h=Object.fromEntries(Object.entries(g.h).slice(-30));ghi()}};
export const xongHen=keo=>{delete g.h[keo];g.h[keo]=-1;ghi()};
export const daXong=keo=>g.h[keo]===-1;
export const boHen=keo=>{if(g.h[keo]>0){delete g.h[keo];ghi()}};
export const canHoi=(nay=Date.now())=>Object.entries(g.h).filter(([,t])=>t>0&&nay-t>3*36e5&&nay-t<14*864e5).sort((a,b)=>b[1]-a[1])[0]?.[0]||null;
// ds: [phiếu 1 đến 3, dáng, có phải mình]. Đi khi quá nửa nhóm muốn đi, toang khi không còn cửa quá nửa.
export function ketQua(ds,n){const N=Math.max(2,n,ds.length),di=ds.filter(x=>x[0]>1).length,ban=ds.length-di;return{N,di,ban,con:N-ds.length,kq:di>N/2?"chot":N-ban<=N/2?"toang":""}}
