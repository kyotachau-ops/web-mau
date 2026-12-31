// Máy gắp thú: mỗi con là một chỗ đã lọc theo giá và quãng đường. Càng tự lia, người chơi bấm để thả.
import {temG} from "./tem.js";
const M="#17142a",giam=matchMedia("(prefers-reduced-motion:reduce)");
const p=(d,f,s=6,o="")=>`<path d="${d}" fill="${f}" stroke="${M}" stroke-width="${s}" stroke-linejoin="round" stroke-linecap="round" ${o}/>`;
const RAY=80,NGHI=104,MANG=63,CACH=54; // thanh ray, chỗ càng nghỉ, máng rơi, khoảng từ càng tới con thú
const CHO=n=>{const d=Math.min(4,n),r=d>1?69:0,x0=240-r*(d-1)/2,o=[];for(let i=0;i<d;i++)o.push([x0+r*i,296]);for(let i=0;i<n-d;i++)o.push([x0+r*(i+.5),238]);return o};
const con=(c,i)=>{const w=c.gia.length*10+16;return`<g data-con="${i}"><g class="than"><g transform="scale(.47) translate(-100 -100)">${temG(c.l,16,i)}</g><g transform="translate(${-w/2} 21) rotate(${i%2?5:-5} ${w/2} 10)"><rect width="${w}" height="22" rx="3" fill="${c.phi?"#ffd21f":"#fff"}" stroke="${M}" stroke-width="3"/><text x="${w/2}" y="17.500" text-anchor="middle" font-family="C" font-size="19" fill="${c.phi?"#d8241a":M}">${c.gia}</text></g></g></g>`};
const den=Array.from({length:13},(_,i)=>`<circle cx="${34+i*27.6}" cy="12" r="4.500"/>`).join("")+Array.from({length:13},(_,i)=>`<circle cx="${34+i*27.6}" cy="59" r="4.500"/>`).join("");
const may=ds=>`<svg class="may1" viewBox="0 0 400 462" preserveAspectRatio="xMidYMax meet" role="img" aria-label="Máy gắp có ${ds.length} con thú, mỗi con là một chỗ hợp ý bạn">
<defs><linearGradient id="gtroi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a9bff"/><stop offset="1" stop-color="#c9efff"/></linearGradient><pattern id="gcham" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="4" cy="4" r="1.700" fill="#ffffff70"/></pattern><clipPath id="gkinh"><path d="M22 66H378V346H22Z"/></clipPath></defs>
<path d="M16 40H384V462H16Z" fill="#ee2c1c" stroke="${M}" stroke-width="7" stroke-linejoin="round"/><path d="M362 60H381V459H362Z" fill="#b81c12"/>
<g clip-path="url(#gkinh)"><path d="M22 66H378V346H22Z" fill="url(#gtroi)"/><path d="M22 66H378V230H22Z" fill="url(#gcham)"/>
<path d="M130 210c0-16 22-20 28-8 6-18 38-16 40 4 18-2 22 20 6 22h-68c-14 0-18-14-6-18Z M286 158c0-12 16-15 21-6 5-14 28-12 30 3 14-1 16 15 4 17h-51c-10 0-13-11-4-14Z" fill="#fff"/>
<path d="M22 262V232h22v-22h26v34h20v-40h30v26h26v-14h24v30h30v-44h26v50h22v-28h30v20h26v-34h24v30h50v80H22Z" fill="#7cc4f7"/>
<path d="M22 326H378V350H22Z" fill="#ffd21f" stroke="${M}" stroke-width="5"/>
<path d="M22 ${RAY-14}H378V${RAY-4}H22Z" fill="#55517a" stroke="${M}" stroke-width="4"/>
<g class="cac">${ds.map(con).join("")}</g>
<g class="cang"><path class="day" d="M0 0V1" stroke="${M}" stroke-width="7"/><path class="day2" d="M0 0V1" stroke="#aab2c2" stroke-width="2.500"/><g class="dau2">
 <g class="mong t">${p("M-7 6C-46 14 -58 46 -40 80L-26 72C-38 46 -28 28 -3 20Z","#dfe6f2",5)}</g><g class="mong s">${p("M7 6C46 14 58 46 40 80L26 72C38 46 28 28 3 20Z","#dfe6f2",5)}</g>
 ${p("M-19 -14H19L24 10C14 22 -14 22 -24 10Z","#ffc61a",5)}<circle r="5.500" cy="2" fill="#ee2c1c" stroke="${M}" stroke-width="3.500"/></g>
 ${p("M-26 -10H26V8H-26Z","#2b2844",4,'class="xeray"')}</g>
<path d="M22 262H100V346H22Z" fill="#ffffff38"/>${p("M100 256V348","none",6)}<path d="M28 268H94" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>
<path d="M300 66L250 346H286L336 66ZM352 66L302 346H312L362 66Z" fill="#fff" opacity=".2"/></g>
<path d="M22 66H378V346H22Z" fill="none" stroke="${M}" stroke-width="6"/>
${p("M4 4H396L390 66H10Z","#ffd21f",6)}<g fill="#fff" stroke="${M}" stroke-width="2.500" class="bong">${den}</g><text x="200" y="48" text-anchor="middle" font-family="C" font-size="31" letter-spacing="1.500" fill="${M}">Hôm nay đi đâu?</text>
<path d="M16 352H384" stroke="${M}" stroke-width="6"/>${p("M30 368H112V446H30Z","#2b2844",6)}<g class="cua">${p("M38 375H104V424H38Z","#7ec8ff",4)}<path d="M50 416L66 382H76L60 416Z" fill="#fff" opacity=".6"/></g>
${p("M134 392H238L250 436H122Z","#ffc61a",5)}<g class="can">${p("M160 408L160 372","none",9)}<circle cx="160" cy="366" r="12" fill="#1f7ae0" stroke="${M}" stroke-width="5"/></g><ellipse cx="160" cy="411" rx="15" ry="6" fill="${M}"/><ellipse class="num" cx="212" cy="411" rx="17" ry="10" fill="#ee2c1c" stroke="${M}" stroke-width="5"/></svg>`;
// Máy đứng chờ trong lúc hỏi ba câu, càng lia qua lại bằng CSS
export const cho=(ds,hoi)=>`<div class="san gapsan" aria-hidden="true">${may(ds).replace(/<g data-con="(\d+)">/g,(_,i)=>`<g transform="translate(${CHO(ds.length)[i]})">`)}</div><div class="do hoi">${hoi}</div>`;
export const html=(ds,moTa)=>`<div class="san gapsan">${may(ds)}<div class="trungqua" aria-hidden="true"></div><div class="canh" aria-hidden="true"></div></div><div class="do gapdo" aria-live="polite">${moTa}</div>`;
// o: {mat(tam) vẽ mặt nhân vật, trung(i) báo con đã gắp, het() khi hết thú}
export function song(tam,ds,o){const $=s=>tam.querySelector(s),svg=$(".may1"),cang=$(".cang"),dau=$(".dau2"),mt=$(".mong.t"),ms=$(".mong.s"),day=$(".day"),day2=$(".day2"),can=$(".can"),cua=$(".cua");
  const X={x:236,y:NGHI,mo:1,lac:0,v:0},cc=ds.map((c,i)=>({i,e:svg.querySelector(`[data-con="${i}"]`),x:0,y:0,q:0,bep:1,con:true}));let giu=null,ban=false,toiX=null,cu=X.x,t0=performance.now();
  const xep=n=>{const con=cc.filter(c=>c.con).sort((a,b)=>a.x-b.x||a.y-b.y),s=CHO(con.length).sort((a,b)=>a[0]-b[0]);return Promise.all(con.map((c,k)=>chay(n,[[c,"x",s[k][0]],[c,"y",s[k][1]]])))};
  const chay=(d,ds2,em=u=>u<.5?2*u*u:1-2*(1-u)**2)=>new Promise(r=>{const a=ds2.map(([o,k])=>o[k]),s=performance.now();if(giam.matches||!d){ds2.forEach(([o,k,b])=>o[k]=b);return r()}const b=()=>{if(!svg.isConnected)return;const u=Math.min(1,(performance.now()-s)/d),e=em(u);ds2.forEach(([o,k,b],i)=>o[k]=a[i]+(b-a[i])*e);u<1?requestAnimationFrame(b):r()};b()});
  const ve=()=>{const dt=Math.min(.05,(performance.now()-t0)/1e3);t0=performance.now();
    if(!ban&&!giam.matches){if(toiX!=null){X.x+=(toiX-X.x)*Math.min(1,dt*9)}else X.x=236+Math.sin(performance.now()/1e3*1.35)*104}
    const vx=dt?(X.x-cu)/dt:0;cu=X.x;X.v+=(-X.lac*70-X.v*5.5-(vx-(X.vt||0))*1.5)*dt;X.vt=vx;X.lac=Math.max(-16,Math.min(16,X.lac+X.v*dt));
    cang.setAttribute("transform",`translate(${X.x.toFixed(1)} ${RAY-8})`);const L=X.y-RAY+8;day.setAttribute("d",`M0 0L${(Math.sin(-X.lac*Math.PI/180)*L*-.5).toFixed(1)} ${L}`);day2.setAttribute("d",day.getAttribute("d"));const lx=Math.sin(-X.lac*Math.PI/180)*L*-.5;
    dau.setAttribute("transform",`translate(${lx.toFixed(1)} ${L}) rotate(${(X.lac*.7).toFixed(1)})`);mt.setAttribute("transform",`rotate(${X.mo*26} -8 8)`);ms.setAttribute("transform",`rotate(${-X.mo*26} 8 8)`);can.setAttribute("transform",`rotate(${Math.max(-20,Math.min(20,vx*.12)).toFixed(1)} 160 411)`);
    if(giu){giu.x=X.x+lx-Math.sin(X.lac*.7*Math.PI/180)*CACH;giu.y=X.y+CACH+(giu.tut||0);giu.q=X.lac*.7}
    for(const c of cc)c.e.setAttribute("transform",`translate(${c.x.toFixed(1)} ${c.y.toFixed(1)}) rotate(${c.q.toFixed(1)}) scale(${(2-c.bep).toFixed(3)} ${c.bep.toFixed(3)})`)};
  const vong=()=>{if(!svg.isConnected)return;if(!document.hidden)ve();requestAnimationFrame(vong)};
  cc.forEach((c,k)=>{c.x=CHO(ds.length)[k][0];c.y=giam.matches?CHO(ds.length)[k][1]:-60-k*46});
  o.mat("");ve();vong();Promise.all(cc.map((c,k)=>chay(420+k*70,[[c,"y",CHO(ds.length)[k][1]]],u=>u*u).then(()=>nay(c))));
  function nay(c){return chay(90,[[c,"bep",.8]]).then(()=>chay(190,[[c,"bep",1]],u=>1-(1-u)**3*Math.cos(u*7)))}
  const viTri=e=>{const r=svg.getScreenCTM();return Math.max(110,Math.min(350,(e.clientX-r.e)/r.a))};
  svg.addEventListener("pointermove",e=>{if(!ban&&(e.pointerType==="mouse"||e.buttons))toiX=viTri(e)});svg.addEventListener("pointerdown",e=>{if(!ban)toiX=viTri(e)});svg.addEventListener("pointerleave",e=>{if(e.pointerType==="mouse")toiX=null});
  return{
    lia(d){if(!ban)toiX=Math.max(110,Math.min(350,(toiX??X.x)+d*34))},
    async gap(){if(ban)return;ban=true;tam.classList.add("dangap");o.mat("cho");
      // con nằm trên được gắp trước, rồi tới con gần càng nhất
      const con=cc.filter(c=>c.con),lo=con.filter(c=>!con.some(d=>d!==c&&d.y<c.y-20&&Math.abs(d.x-X.x)<34&&Math.abs(d.x-c.x)<40)),m=(lo.length?lo:con).reduce((a,b)=>Math.abs(b.x-X.x)<Math.abs(a.x-X.x)?b:a);
      await chay(260,[[X,"x",m.x]]);await chay(620,[[X,"y",m.y-CACH]],u=>u*u);navigator.vibrate?.(18);chay(90,[[m,"bep",.86]]);await chay(200,[[X,"mo",.12]]);m.bep=1;m.con=false;svg.querySelector(".cac").append(m.e);giu=m;m.tut=0;
      await chay(480,[[X,"y",(m.y-CACH+NGHI)/2]]);o.mat("so");X.v+=70;await chay(150,[[m,"tut",11],[X,"mo",.42]]);navigator.vibrate?.(12);await chay(130,[[m,"tut",3],[X,"mo",.12]]); // tuột một nhịp cho hồi hộp
      await chay(420,[[X,"y",NGHI]]);await chay(640,[[X,"x",MANG]]);await chay(160,[]);chay(140,[[X,"mo",1]]);giu=null;await chay(430,[[m,"y",400],[m,"q",m.q+24]],u=>u*u);
      navigator.vibrate?.([20,40,30]);if(!svg.isConnected)return;cua.classList.add("mocua");tam.classList.add("rung");await chay(300,[]);tam.classList.remove("rung");
      const c=ds[m.i],T=$(".trungqua");T.innerHTML=`<i></i><svg viewBox="-14 -16 228 232">${temG(c.l,15,m.i)}</svg>`;tam.classList.add("coqua");o.trung(m.i,cc.filter(c=>c.con).length)},
    async lai(){tam.classList.remove("coqua","dangap");cua.classList.remove("mocua");o.mat("");
      if(!cc.some(c=>c.con)){for(const[k,c]of cc.entries()){c.con=true;c.x=CHO(ds.length)[k][0];c.y=-60-k*40;c.q=0}await xep(520)}else await xep(320);
      await chay(420,[[X,"x",236+Math.sin(performance.now()/1e3*1.35+.57)*104]]);toiX=null;ban=false}}}
