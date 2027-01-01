// Luồng nền: dựng nhà ở đây để tay kéo bản đồ không bị khựng
import {lamO} from "./dungnha.js";
onmessage=e=>{const{k,...v}=e.data;let r=null;try{r=lamO(v)}catch(x){postMessage({k,loi:String(x)});return}postMessage({k,r},[r.W.buffer,r.G.buffer,r.C.buffer,r.tx.buffer,r.ty.buffer,...(r.nen?[r.nen.buffer]:[])])};
