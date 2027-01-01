// Nạp dữ liệu theo từng loại, và nhớ những gì người dùng làm. Mọi thứ nằm trên máy người dùng.
import {DAU} from "./cauhinh.js";
import {kieu} from "./logic.js";
import {DIP} from "./goiy.js";
const goc=new URL("../data/",import.meta.url),nho={},hoi={};
export const tt=()=>hoi.tt||(hoi.tt=lay("thong-tin.json"));
async function lay(f){for(let i=0;;i++){try{const r=await fetch(new URL(f,goc));if(!r.ok)throw Error(r.status);return await(f.endsWith(".bin")?r.arrayBuffer():r.json())}catch(e){if(i>=2)throw e;await new Promise(x=>setTimeout(x,600*(i+1)))}}}
export const den=()=>hoi.den||(hoi.den=lay("den.bin"));
export const co=l=>nho[l];
export function nap(l){return hoi[l]||(hoi[l]=lay(l+".json").then(j=>{j.cho.forEach((c,i)=>{c.l=l;c.i=i;if(c.g!=null)c._s=j.gia[c.g].gia;if(l==="an")c._kieu=kieu(c,j.gia)});j.theo=new Map(j.cho.map(c=>[c.id,c]));return nho[l]=j}).catch(e=>{delete hoi[l];throw e}))}
export async function cho(id){const l=DAU[id?.[0]];if(!l)return null;const j=await nap(l);return j.theo.get(id)||null}
export const gia=c=>c?.g==null?null:nho[c.l].gia[c.g];
// Lần trước đi với ai: nhớ để khỏi hỏi lại. Sai dạng thì bỏ
const dipSach=d=>d&&Object.hasOwn(DIP,d.dip)&&Number.isInteger(d.n)&&d.n>0&&d.n<=10&&DIP[d.dip].to.includes(d.b)&&(DIP[d.dip].be==null?d.be===null:Number.isInteger(d.be)&&d.be>=0&&d.be<=6)?{dip:d.dip,n:d.n,be:d.be,b:d.b}:null;
const K="dilandau.saigon.1",doc=()=>{try{const d=JSON.parse(localStorage[K]||"{}");return{nv:d.nv&&typeof d.nv==="object"?d.nv:null,luu:Array.isArray(d.luu)?d.luu:[],di:Array.isArray(d.di)?d.di:[],ss:Array.isArray(d.ss)?d.ss:[],rap:Array.isArray(d.rap)?d.rap:[],cu:Array.isArray(d.cu)?d.cu:[],gu:d.gu&&typeof d.gu==="object"?d.gu:{},dip:dipSach(d.dip)}}catch{return{nv:null,luu:[],di:[],ss:[],rap:[],cu:[],gu:{},dip:null}}};
export const toi=doc();
const ghi=()=>{try{localStorage[K]=JSON.stringify(toi);return true}catch{return false}};
export const co2=(k,id)=>toi[k].some(x=>x.id===id);
export function doi(k,id,them={}){const c=co2(k,id);toi[k]=c?toi[k].filter(x=>x.id!==id):[...toi[k],{id,...them}];ghi();return!c}
// Chấm điểm nằm ngay trong mục đã đi: cham 1 đến 3, gia d(đúng) c(cao hơn) t(thấp hơn), luc là giá đang ghi lúc bấm
export const daDi=id=>toi.di.find(x=>x.id===id);
export const diem=id=>{const k=daDi(id)?.cham;return k===1||k===2||k===3?k:0};
export function ghiDi(id,them){toi.di=toi.di.map(x=>x.id===id?{...x,...them}:x);return ghi()}
export function traLai(x){if(!co2("di",x.id)){toi.di=[...toi.di,x];ghi()}}
export function ssDoi(id){ // khay so sánh: tối đa 2 chỗ, luôn cùng loại
  if(toi.ss.includes(id))toi.ss=toi.ss.filter(x=>x!==id);else{toi.ss=toi.ss.filter(x=>x[0]===id[0]);toi.ss=[...toi.ss,id].slice(-2)}ghi();return toi.ss}
export function ssDat(a){toi.ss=a.filter(Boolean).slice(0,2);ghi()}
// Gu: điểm cộng dồn theo món hoặc hãng, chỉ nằm trên máy. cu: những chỗ vừa được gợi ý, để lần sau đưa chỗ khác. rap: kèo đang ráp
export function guThem(k,d){toi.gu[k]=Math.max(-4,Math.min(6,(toi.gu[k]||0)+d));if(!toi.gu[k])delete toi.gu[k];ghi()}
export function nhoCu(ids){toi.cu=[...toi.cu.filter(x=>!ids.includes(x)),...ids].slice(-90);ghi()}
export function rapDat(ids){toi.rap=ids.slice(0,4);ghi()}
export function dipDat(k){toi.dip=dipSach(k);ghi()}
export function nvDat(o){toi.nv=o;return ghi()}
export function xoaHet(){toi.nv=null;toi.luu=[];toi.di=[];toi.ss=[];toi.rap=[];toi.cu=[];toi.gu={};toi.dip=null;try{localStorage.removeItem(K)}catch{}}
export const banSao=()=>JSON.stringify({dilandau:1,luu:toi.luu,di:toi.di,nv:toi.nv});
export function napBanSao(s){const d=JSON.parse(s);if(d.dilandau!==1)throw Error("sai tệp");const s1=a=>(Array.isArray(a)?a:[]).filter(x=>/^[gpcavh][0-9a-f]{7}$/.test(x?.id)).map(x=>({id:x.id,...(x.ngay&&/^\d{4}-\d\d-\d\d$/.test(x.ngay)?{ngay:x.ngay}:{}),...([1,2,3].includes(x.cham)?{cham:x.cham}:{}),...(["d","c","t"].includes(x.gia)&&Number.isInteger(x.luc)?{gia:x.gia,luc:x.luc}:{}),...(/^[vpac][0-9a-f]{7}(-[vpac][0-9a-f]{7}){0,3}$/.test(x.keo)?{keo:x.keo}:{})}));if(d.nv&&typeof d.nv==="object")toi.nv=Object.fromEntries(Object.entries(d.nv).filter(([k,v])=>/^[a-z]{2,6}$/.test(k)&&Number.isInteger(v)));for(const k of["luu","di"])for(const x of s1(d[k]))if(!co2(k,x.id))toi[k].push(x);ghi()}
