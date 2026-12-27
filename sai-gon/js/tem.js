// Sáu nhân vật đồ vật và các tag giá kiểu truyện tranh, dùng chung cho giao diện lẫn bản đồ.
import {LOAI} from "./cauhinh.js";
const M="#17142a";
// [màu, nét vẽ] xếp từ dưới lên, trong khung 200 x 200
export const TEM_={an:[['#1c1b29','M20 92h160c0 60-34 92-80 92S20 152 20 92Z'],['#e63f2e','M20 92h160c0 60-34 92-80 92S20 152 20 92Z'],['#fffaf0','M27 124h146l-8 20H35Z'],['#ffe08a','M28 92q14-34 34-12 12-30 34-8 16-28 38 2 20-22 38 18Z'],['#8c4a2a','M112 76 172 8l10 8-56 66ZM132 78l56-54 8 9-50 50Z'],['#2f9e44','M52 76a10 10 0 1 1 20 0 10 10 0 1 1-20 0ZM70 66a8 8 0 1 1 16 0 8 8 0 1 1-16 0Z']],
cafe:[['#dff2f7','M44 50h112l-16 134H60Z'],['#6b3a1f','M48 82h104l-6 52H54Z'],['#f3ddb3','M54 134h92l-6 50H60Z'],['#fffaf0','M70 60h26v26H70ZM104 66h24v24h-24Z'],['#e63f2e','M112 80 132 0h13l-20 80Z']],
phim:[['#fffaf0','M40 74h120l-14 112H54Z'],['#e63f2e','M40 74h24l6 112H54ZM88 74h24l-2 112H90ZM136 74h24l-14 112h-16Z'],['#ffe08a','M30 62a22 22 0 0 1 32-26 28 28 0 0 1 48-10 26 26 0 0 1 42 16 20 20 0 0 1 14 34H36a16 16 0 0 1-6-14Z']],
choi:[['#fffaf0','M94 100h12l40 88h-14L100 116 68 188H54Z'],['#0ea47a','M44 182h112v12H44Z'],['#e63f2e','M100 14a80 80 0 1 0 .1 0ZM100 26a68 68 0 1 1-.1 0Z'],['#fffaf0','M97 26h6v136h-6ZM32 91h136v6H32Z'],['#ffc61a','M88 94a12 12 0 1 1 24 0 12 12 0 1 1-24 0ZM86 6h28v24H86ZM86 158h28v24H86Z'],['#1f6fe0','M8 82h28v24H8ZM164 82h28v24h-28Z']],
gym:[['#1c1b29','M10 66h28v72H10ZM162 66h28v72h-28Z'],['#7a4dff','M36 50h26v104H36ZM138 50h26v104h-26Z'],['#aab2c2','M62 92h76v20H62Z']],
hoc:[['#1f6fe0','M26 140h148v40H26Z'],['#fffaf0','M36 150h138v20H36Z'],['#ffc61a','M36 98h138v40H36Z'],['#fffaf0','M36 108h128v20H36Z'],['#e63f2e','M28 56h134v40H28Z'],['#fffaf0','M38 66h124v20H38Z']]};
const MAT={an:[100,112],cafe:[100,128],phim:[100,128],choi:[100,94],gym:[100,102],hoc:[100,76]};
// Màu thay cho từng con, để một máy gắp toàn quán cà phê vẫn đủ màu
const DOI={an:["#e63f2e",["#e63f2e","#1f7ae0","#12a378","#ffb21a","#7a4dff"]],cafe:["#6b3a1f",["#6b3a1f","#5fae4b","#f0709a","#9a6be0","#e08a2c"]],phim:["#e63f2e",["#e63f2e","#1f7ae0","#7a4dff","#12a378","#ff8a1f"]],choi:["#e63f2e",["#e63f2e","#7a4dff","#1f7ae0","#ff8a1f","#e0459a"]],gym:["#7a4dff",["#7a4dff","#e63f2e","#12a378","#1f7ae0","#ff8a1f"]],hoc:["#e63f2e",["#e63f2e","#12a378","#7a4dff","#ff8a1f","#e0459a"]]};
export const temG=(k,w=15,v=0)=>{const[g,ds]=DOI[k],mau=f=>f===g?ds[v%ds.length]:f;return`<g stroke="${M}" stroke-width="${w}" stroke-linejoin="round" fill="${M}" fill-rule="evenodd">${TEM_[k].map(([,d])=>`<path d="${d}"/>`).join("")}</g><g fill-rule="evenodd">${TEM_[k].map(([f,d])=>`<path fill="${mau(f)}" d="${d}"/>`).join("")}</g>${[-19,19].map(u=>{const[x,y]=MAT[k];return`<ellipse cx="${x+u}" cy="${y}" rx="14" ry="18" fill="${M}"/><ellipse cx="${x+u}" cy="${y+2}" rx="11" ry="14" fill="#fff"/><ellipse cx="${x+u+1}" cy="${y+3}" rx="8" ry="11" fill="${M}"/><circle cx="${x+u-3}" cy="${y-3}" r="4.500" fill="#fff"/>`}).join("")}`};
export const tem=(k,v=0)=>`<svg class="tem" viewBox="-14 -16 228 232" aria-hidden="true">${temG(k,15,v)}</svg>`;
const ve=(x,k,cx,cy,r)=>{x.save();x.translate(cx-r,cy-r);x.scale(r/100,r/100);x.lineJoin="round";for(const[w,c]of[[34,"#fff"],[17,M]]){x.lineWidth=w;x.strokeStyle=c;for(const[,d]of TEM_[k])x.stroke(new Path2D(d))}for(const[f,d]of TEM_[k]){x.fillStyle=f;x.fill(new Path2D(d),"evenodd")}
  const[mx,my]=MAT[k],e=(a,b,u,v,f)=>{x.fillStyle=f;x.beginPath();x.ellipse(a,b,u,v,0,0,7);x.fill()};for(const u of[-19,19]){e(mx+u,my,14,18,M);e(mx+u,my+2,11,14,"#fff");e(mx+u+1,my+3,8,11,M);e(mx+u-3,my-3,4.5,4.5,"#fff")}x.restore()};
// Tag giá: thẻ xéo viền mực, hình nhân vật thò ra bên trái. Miễn phí thì nổ hình sao.
export function anhTag(l,gia){const k=2,c=document.createElement("canvas"),x=c.getContext("2d"),phi=gia==="0đ",t=phi?"FREE":gia,cs=phi?21:22;x.font=`700 ${cs}px C`;const wt=Math.ceil(x.measureText(t).width),w=wt+(phi?52:58),h=phi?56:50;c.width=w*k;c.height=h*k;x.scale(k,k);x.font=`700 ${cs}px C`;x.lineJoin="round";
  const duong=()=>{x.beginPath();if(phi){const cx=w/2+3,cy=25,n=11;for(let i=0;i<n*2;i++){const a=i/n/2*6.283-1.5,r=i%2?.74:1;x.lineTo(cx+Math.cos(a)*(w/2-7)*r,cy+Math.sin(a)*21*r)}x.closePath()}else{x.moveTo(17,9);x.lineTo(w-4,6);x.lineTo(w-8,37);x.lineTo(w/2+7,38);x.lineTo(w/2,46);x.lineTo(w/2-6,38);x.lineTo(13,39);x.closePath()}};
  duong();x.lineWidth=8;x.strokeStyle="#fff";x.stroke();x.lineWidth=4.5;x.strokeStyle=M;x.stroke();x.fillStyle=phi?"#ffd21f":LOAI[l].mau;x.fill();
  if(!phi){x.save();duong();x.clip();x.fillStyle="#ffffff30";x.beginPath();x.moveTo(0,0);x.lineTo(w,0);x.lineTo(w,17);x.lineTo(0,23);x.fill();x.restore()}
  if(!phi)ve(x,l,17,23,14);x.textBaseline="middle";const tx=phi?(w-wt)/2+3:37,ty=phi?26:23.5;x.lineWidth=phi?4:5.5;x.strokeStyle=phi?"#fff":M;x.strokeText(t,tx,ty);x.fillStyle=phi?"#e8281c":"#fff";x.fillText(t,tx,ty);
  if(phi)ve(x,l,13,17,11);
  return{data:x.getImageData(0,0,w*k,h*k),w,h}}
