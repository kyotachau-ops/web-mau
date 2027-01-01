// Dành cho máy có chuột: thẻ hiện lên khi rê vào bảng giá, danh sách và bản đồ sáng theo nhau, cụm nút phóng và xoay.
const ic=p=>`<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
export const coChuot=matchMedia("(hover:hover) and (pointer:fine) and (min-width:900px)");
export function taoChuot(api,{ban,tam,ve,tim}){const m=api.m,e=document.createElement("div"),dk=document.createElement("div");let c=null,tu="",khung=0;
  e.id="ho";e.setAttribute("aria-hidden","true");ban.append(e);
  // thẻ luôn nằm gọn trong khung bản đồ; chỗ ở ngoài khung thì thẻ nép vào mép và mũi nhọn chỉ về hướng đó
  const dat=()=>{if(!c)return;const p=m.project([c.x,c.y]),W=ban.clientWidth,H=ban.clientHeight,w=e.offsetWidth,h=e.offsetHeight,cao=tu==="ban"?50:tu==="cham"?16:54,ngoai=p.x<0||p.x>W||p.y<0||p.y>H,duoi=!ngoai&&p.y-cao-h<14;
    const x=Math.max(ngoai?34:14,Math.min(W-w-80,p.x-w/2)),y=Math.max(ngoai?34:14,Math.min(H-h-40,duoi?p.y+20:p.y-cao-h));e.style.transform=`translate(${Math.round(x)}px,${Math.round(y)}px)`;e.classList.toggle("duoi",duoi);e.classList.toggle("ngoai",ngoai);
    e.style.setProperty("--x",Math.max(22,Math.min(w-22,p.x-x))+"px");if(ngoai){const a=p.x-x-w/2,b=p.y-y-h/2,k=Math.min(w/2/Math.abs(a||1),h/2/Math.abs(b||1));e.style.setProperty("--g",Math.atan2(b,a)+"rad");e.style.setProperty("--ax",w/2+a*k+"px");e.style.setProperty("--ay",h/2+b*k+"px")}};
  const mo=(n,t)=>{if(n?.id===c?.id&&t===tu)return;c=n;tu=t;for(const q of tam.querySelectorAll(".sang"))q.classList.remove("sang");if(!n){e.className="";return}
    e.innerHTML=ve(n);e.className="";void e.offsetWidth;e.className="hien";dat();if(t!=="ds")tam.querySelector(`[data-id="${CSS.escape(n.id)}"]`)?.classList.add("sang")};
  m.on("move",()=>{if(c&&!khung)khung=requestAnimationFrame(()=>{khung=0;dat()})});
  let lan=0;api.re=async p=>{const k=++lan;if(!coChuot.matches||!p){if(tu!=="ds")mo(null,"");return}const n=await tim(p);if(k===lan)mo(n,p.cham?"cham":"ban")};
  m.on("dragstart",()=>{lan++;mo(null,"")});
  tam.addEventListener("pointerover",v=>{if(!coChuot.matches||v.pointerType!=="mouse")return;const o=v.target.closest("[data-id]");if(!o)return tu==="ds"&&mo(null,"");const k=++lan;tim({id:o.dataset.id}).then(n=>{if(k===lan&&n)mo(n,"ds")})});
  tam.addEventListener("pointerleave",()=>{lan++;if(tu==="ds")mo(null,"")});
  // cụm nút
  dk.id="dk";dk.setAttribute("role","group");dk.setAttribute("aria-label","Điều khiển bản đồ");
  dk.innerHTML=[["vao","Phóng to",'<path class="n" d="M12 5v14M5 12h14"/>'],["ra","Thu nhỏ",'<path class="n" d="M5 12h14"/>'],["xoay","Xoay bản đồ",'<path class="n" d="M19 12a7 7 0 1 1-2.300-5.200M19 3v5h-5"/>'],["nghieng","Nhìn thẳng xuống",'<path class="n" d="m12 4 8 4-8 4-8-4ZM4 12l8 4 8-4M4 16l8 4 8-4"/>']].map(([k,t,p])=>`<button data-dk="${k}" aria-label="${t}" title="${t}">${ic(p)}</button>`).join("");ban.after(dk);
  const nut=dk.querySelector('[data-dk="nghieng"]'),ten=()=>{const t=m.getPitch()>20?"Nhìn thẳng xuống":"Nhìn nghiêng";nut.title=t;nut.setAttribute("aria-label",t)};m.on("pitchend",ten);
  dk.addEventListener("click",v=>{const k=v.target.closest("button")?.dataset.dk;if(!k)return;api.dung();const o={duration:matchMedia("(prefers-reduced-motion:reduce)").matches?0:k==="xoay"?900:450,essential:true};
    if(k==="vao")m.easeTo({zoom:Math.min(17.8,m.getZoom()+1),...o});else if(k==="ra")m.easeTo({zoom:Math.max(9.4,m.getZoom()-1),...o});else if(k==="xoay")m.easeTo({bearing:m.getBearing()+60,...o});else m.easeTo({pitch:m.getPitch()>20?0:60,...o})});
  return{dong(){lan++;mo(null,"")}}}
