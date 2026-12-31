// Điểm chung của mọi người. Chưa có mayChu trong cauhinh.js thì cả phần này tắt, web chạy như cũ.
// Trên máy: may là mã ngẫu nhiên, ve là vé của máy chủ, hang là phiếu chưa gửi được (0 là bỏ phiếu).
import {CAUHINH} from "./cauhinh.js";
export const co=!!CAUHINH.mayChu;
const K="dilandau.saigon.gop",doc=()=>{try{const d=JSON.parse(localStorage[K]||"{}");return d&&typeof d==="object"?{...d,hang:d.hang&&typeof d.hang==="object"?d.hang:{}}:{hang:{}}}catch{return{hang:{}}}};
let g=doc(),bang={},dangGui=null,hen;const nghe=new Set();
const ghi=()=>{try{localStorage[K]=JSON.stringify(g)}catch{}};
export const bat=()=>co&&!g.tat;
export const khiDoi=f=>nghe.add(f);
const bao=id=>nghe.forEach(f=>f(id));
const may=()=>g.may||(g.may=crypto.randomUUID?.()||[8,4,4,4,12].map(n=>[...crypto.getRandomValues(new Uint8Array(n))].map(x=>(x&15).toString(16)).join("")).join("-"));
export const so=id=>{const t=bang[id];return t&&t[0]+t[1]+t[2]>0?t:null};
export async function goi(p,d){const r=await fetch(CAUHINH.mayChu+p,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(d),keepalive:true});if(r.ok)return r.json();throw Object.assign(Error(p+" "+r.status),{ma:r.status})}
export async function nap(){if(!co)return;try{const r=await fetch(CAUHINH.mayChu+"/diem");if(r.ok){bang=await r.json();bao()}}catch{}}
// Turnstile chỉ tải khi chấm lần đầu, và chỉ hiện ô khi Cloudflare nghi là máy tự bấm
let ts;const taiTs=()=>ts||(ts=new Promise((x,y)=>{const s=document.createElement("script");s.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";s.onload=()=>x(window.turnstile);s.onerror=()=>{ts=null;s.remove();y(Error("turnstile"))};document.head.append(s)}));
async function xinVe(){const t=await taiTs(),o=document.createElement("div");o.id="nguoithat";o.setAttribute("role","group");o.setAttribute("aria-label","Xác minh để tính phiếu");o.innerHTML='<p>Bấm vào ô này để phiếu được tính</p><div></div><button>Để sau</button>';document.body.append(o);let id;
  try{const ma=await new Promise((x,y)=>{const h=setTimeout(()=>y(Error("lau")),60000);o.lastChild.onclick=()=>y(Error("để sau"));
      id=t.render(o.children[1],{sitekey:CAUHINH.turnstile,language:"vi",appearance:"interaction-only",callback:x,"before-interactive-callback":()=>{clearTimeout(h);o.classList.add("hien")},"error-callback":()=>{y(Error("turnstile"));return true}})});
    g.ve=(await goi("/xac-minh",{may:may(),ma})).ve;ghi()}finally{if(id!=null)t.remove(id);o.remove()}}
async function gui1(){
  if(g.xoa){await goi("/xoa",{may:g.xoa});delete g.xoa;ghi()}
  for(const id of Object.keys(g.hang)){const p=g.hang[id];
    for(let lan=0;;lan++){try{if(p&&!g.ve)await xinVe();const r=await goi("/cham",{may:may(),ve:g.ve,id,...(p||{cham:0})});bang[id]=r.t;bao(id)}
      catch(e){if(e.ma===401&&!lan){g.ve=null;continue}if(![400,404].includes(e.ma))throw e}break}
    if(g.hang[id]===p){delete g.hang[id];ghi()}}}
export function day(cho=0){if(!co)return;clearTimeout(hen);hen=setTimeout(()=>{if(dangGui)return dangGui.then(()=>day());dangGui=gui1().catch(e=>console.warn("Chưa gửi được điểm:",e.message)).finally(()=>dangGui=null).then(()=>{})},cho)}
// Chờ một nhịp vì người ta hay trả lời thêm câu giá ngay sau khi chọn mặt
const goiPhieu=x=>x?.cham||x?.gia?{...(x.cham?{cham:x.cham}:{}),...(x.gia?{gia:x.gia,luc:x.luc}:{})}:null;
export function gui(id,x){if(!bat())return;g.hang[id]=goiPhieu(x)||0;ghi();day(1600)}
function rut(){const m=g.may;g.hang={};g.may=g.ve=undefined;if(m)g.xoa=m;ghi();day()}
export function doi(di){g.tat=!g.tat;if(g.tat)rut();else{for(const x of di)if(goiPhieu(x))g.hang[x.id]=goiPhieu(x);ghi();day()}return!g.tat}
export function xoaHet(){if(co)rut()}
export function dem(k){if(co)goi("/dem",{k}).catch(()=>{})}
export function song(){if(!co)return;nap();if(Object.keys(g.hang).length||g.xoa)day(2500);addEventListener("online",()=>{nap();day(800)});
  const n=new Date().toLocaleDateString("sv");if(g.ngay!==n){g.ngay=n;ghi();dem("vao")}}
