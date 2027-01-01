// Dựng hình cho một ô bản đồ: tường, mái, cây, và tấm "mái phẳng" in xuống đất để nhìn từ xa phố vẫn kín nhà.
// Không đụng tới trang hay WebGL, nên chạy được ở luồng nền (tho.js) và trong Node (cong-cu/sai-gon/ban-do/6_xa.mjs).
const N=32768,E=8192,MPU=40075016.686*Math.cos(10.78*Math.PI/180)/N/E;
// số màu 0..31 của một căn; tính bằng số nguyên để tấm in dưới đất và mái 3D luôn cùng màu
export const soMau=(i,x,y)=>{let h=Math.imul(i+1,0x9E3779B1)^Math.imul(x,0x85EBCA77)^Math.imul(y,0xC2B2AE3D);h=Math.imul(h^h>>>15,0x2C1B3C6D);h=Math.imul(h^h>>>12,0x297A2D39);return(h^h>>>15)>>>27};
export const TO=[[.90,.42,.30],[.42,.66,.86],[.50,.76,.66],[.80,.52,.40],[.80,.84,.88],[.96,.60,.38],[.68,.75,.84]],BA=[[.84,.81,.75],[.76,.74,.70],[.86,.68,.55],[.72,.78,.72],[.90,.87,.80]];
const mauMai=(loai,so)=>{const k=loai&7,m=loai>>3,h=(so+.5)/32,[c,s]=m===1?[TO[Math.floor(h*6.99)],.95]:m===2?[h<.5?[.95,.50,.32]:[.86,.40,.28],.92]:k===3?[[.70,.75,.80],1]:[BA[Math.floor(h*4.99)],1.01];return c.map(v=>Math.min(255,v*s*255))};
export const LE=512; // tấm in rộng hơn ô mỗi bên chừng này, cho căn nằm vắt qua mép
// in mái phẳng: quét gấp đôi cỡ rồi thu lại cho mịn. Trả về màu đã nhân độ phủ, 4 byte mỗi điểm
export function inMai(D,ox,oy,co,le=LE,cay=false){const R=co*2,T=R/(E+2*le),b=new Uint8Array(R*R),bang=[[0,0,0]],chi=new Map(),X=new Float32Array(256),Y=new Float32Array(256),G=[];
  const so=c=>{const k=c.map(Math.round).join();let i=chi.get(k);if(!i){i=bang.push(c)-1;chi.set(k,i)}return i};
  if(cay){const x=[[94,160,74],[80,146,78],[120,176,74]].map(so);for(let i=0;i<D.t;i++){const u=(D.cx[i]+le)*T,v=(D.cy[i]+le)*T,r=D.cr[i]*.1/MPU*T;for(let q=Math.max(0,Math.ceil(v-r));q<=Math.min(R-1,v+r);q++){const w=Math.sqrt(Math.max(0,r*r-(q-v)**2));b.fill(x[i%3],q*R+Math.max(0,Math.ceil(u-w)),q*R+Math.max(0,Math.min(R,Math.floor(u+w)+1)))}}}
  for(let i=0,o=0;i<D.n;i++){const s=D.sl[i];let px=D.x0[i],py=D.y0[i],a=1e9,z=-1e9;for(let j=0;j<s;j++){if(j){px+=D.dx[o];py+=D.dy[o];o++}X[j]=(px+le)*T-.5;Y[j]=(py+le)*T-.5;a=Math.min(a,Y[j]);z=Math.max(z,Y[j])}
    const c=so(mauMai(D.loai[i],soMau(i,ox,oy)));for(let q=Math.max(0,Math.ceil(a));q<=Math.min(R-1,z);q++){G.length=0;for(let j=0,k=s-1;j<s;k=j++)if(Y[j]>q!==Y[k]>q)G.push(X[j]+(q-Y[j])*(X[k]-X[j])/(Y[k]-Y[j]));G.sort((u,v)=>u-v);
      for(let g=0;g+1<G.length;g+=2){const u=Math.max(0,Math.ceil(G[g])),v=Math.min(R,Math.floor(G[g+1])+1);if(v>u)b.fill(c,q*R+u,q*R+v)}}}
  const r=new Uint8Array(co*co*4);for(let y=0;y<co;y++)for(let x=0;x<co;x++){const p=(y*2*R+x*2),A=b[p],B=b[p+1],C=b[p+R],F=b[p+R+1];if(!(A|B|C|F))continue;const q=(y*co+x)*4,ca=bang[A],cb=bang[B],cc=bang[C],cf=bang[F];for(let k=0;k<3;k++)r[q+k]=(ca[k]+cb[k]+cc[k]+cf[k])/4;r[q+3]=((A>0)+(B>0)+(C>0)+(F>0))*63.75}return r}
// thu về 16 bit mỗi điểm cho nhẹ bộ nhớ máy
const gon=r=>{const o=new Uint16Array(r.length/4);for(let i=0,j=0;i<o.length;i++,j+=4)o[i]=(r[j]+8)*15/263<<12|((r[j+1]+8)*15/263|0)<<8|((r[j+2]+8)*15/263|0)<<4|(r[j+3]+8)*15/263;return o};
export const CO=512;
export function lamO({raw,muc,x,y,nen}){const D=tai(raw);return{...dung(D,muc,x,y),nen:nen?gon(inMai(D,x,y,CO)):null}}
export const tai=b=>{const d=new Uint8Array(b),v=new DataView(b);let o=8;const n=v.getUint16(2,true),t=v.getUint32(4,true);
  const u8=k=>d.subarray(o,o+=k),i16=(k,dau)=>{const r=dau?new Int16Array(k):new Uint16Array(k);for(let i=0;i<k;i++)r[i]=d[o+i]|d[o+k+i]<<8;o+=2*k;return r};
  const sl=u8(n),loai=u8(n),cao=i16(n),chan=i16(n),x0=i16(n,1),y0=i16(n,1);let m=0;for(const a of sl)m+=a-1;const dx=i16(m,1),dy=i16(m,1);
  return{n,t,sl,loai,cao,chan,x0,y0,dx,dy,cx:i16(t),cy:i16(t),cr:u8(t),ch:u8(t)}};
// Cắt đa giác thành tam giác (cắt tai); vòng ngược chiều kim đồng hồ khi y hướng lên
function catTai(X,Y){const n=X.length,I=[...Array(n).keys()],R=[];let dem=0;const cr=(a,b,c)=>(X[b]-X[a])*(Y[c]-Y[a])-(Y[b]-Y[a])*(X[c]-X[a]);
  for(let i=0;I.length>3&&dem<=I.length;){const k=I.length,a=I[(i+k-1)%k],b=I[i%k],c=I[(i+1)%k];let tot=cr(a,b,c)<0;if(tot)for(const p of I){if(p===a||p===b||p===c||X[p]===X[a]&&Y[p]===Y[a]||X[p]===X[c]&&Y[p]===Y[c]||X[p]===X[b]&&Y[p]===Y[b])continue;if(cr(a,b,p)<=0&&cr(b,c,p)<=0&&cr(c,a,p)<=0){tot=false;break}}
    if(tot||cr(a,b,c)===0){R.push(a,b,c);I.splice(i%k,1);dem=0;if(i>=I.length)i=0}else{i=(i+1)%k;dem++}}
  if(I.length===3)R.push(...I);return R}
export function dung(D,muc,ox,oy){ // muc: dựng mấy phần 16 số nhà (ô ở xa chỉ cần nhà to), đỡ bộ nhớ và thời gian
  const n16=Math.ceil(D.n*muc/16);
  let W=new ArrayBuffer(1<<20),wi=new Int16Array(W),wu=new Uint16Array(W),wb=new Uint8Array(W),nw=0,G=new ArrayBuffer(1<<20),gi=new Int16Array(G),gu=new Uint16Array(G),gb=new Uint8Array(G),gs=new Int8Array(G),ng=0;
  const noW=()=>{const m=new ArrayBuffer(W.byteLength*2);new Uint8Array(m).set(wb);W=m;wi=new Int16Array(W);wu=new Uint16Array(W);wb=new Uint8Array(W)},noG=()=>{const m=new ArrayBuffer(G.byteLength*2);new Uint8Array(m).set(gb);G=m;gi=new Int16Array(G);gu=new Uint16Array(G);gb=new Uint8Array(G);gs=new Int8Array(G)};
  const tuong=(x0,y0,x1,y1,a,b,id,l,mat)=>{if((nw+1)*16>W.byteLength)noW();const k=nw*8;wi[k]=x0;wi[k+1]=y0;wi[k+2]=x1;wi[k+3]=y1;wu[k+4]=a;wu[k+5]=b;wu[k+6]=id;wb[nw*16+14]=l;wb[nw*16+15]=mat;nw++};
  const dinh=(x,y,z,id,nx,ny,mai,kieu)=>{if((ng+1)*12>G.byteLength)noG();const k=ng*6;gi[k]=x;gi[k+1]=y;gu[k+2]=z;gu[k+3]=id;gs[ng*12+8]=nx*127;gs[ng*12+9]=ny*127;gb[ng*12+10]=mai|soMau(id,ox,oy)<<3;gb[ng*12+11]=kieu;ng++};
  const hop=(P,a,b,id,l)=>{for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length];tuong(p[0],p[1],q[0],q[1],a,b,id,l,1)}for(let i=2;i<P.length;i++){dinh(P[0][0],P[0][1],b,id,0,0,0,l);dinh(P[i-1][0],P[i-1][1],b,id,0,0,0,l);dinh(P[i][0],P[i][1],b,id,0,0,0,l)}};
  const them=[],mocW=[0],mocG=[0],B=16,tx=new Float32Array(D.n),ty=new Float32Array(D.n);let o=0;
  for(let i=0;i<n16;i++){const s=D.sl[i],X=[D.x0[i]],Y=[D.y0[i]];for(let j=1;j<s;j++,o++){X.push(X[j-1]+D.dx[o]);Y.push(Y[j-1]+D.dy[o])}
    const kieu=D.loai[i]&7;let mai=D.loai[i]>>3,c=D.cao[i],a=D.chan[i],mx=0,my=0;for(let j=0;j<s;j++){mx+=X[j];my+=Y[j]}tx[i]=mx/=s;ty[i]=my/=s;
    const L=[];for(let j=0;j<s;j++){const k=(j+1)%s;L.push(Math.hypot(X[k]-X[j],Y[k]-Y[j])*MPU)}const r=Math.abs(Math.sin(i*91.7+D.n)*9973)%1;
    const bon=s===4||s===5&&Math.min(...L)<1.2,tam=s===4&&mai&&kieu!==2;
    if(kieu===5)a=Math.max(a,c-4);
    if(tam){ // mái dốc hai bên theo chiều dài nhà
      const k=L[0]+L[2]>=L[1]+L[3]?0:1,q=j=>(k+j)%4,ng_=Math.min(L[q(1)],L[q(3)]),d=Math.round(10*Math.min(ng_*(mai===2?.30:.14),mai===2?4.5:3)),m=(u,v)=>[(X[u]+X[v])/2,(Y[u]+Y[v])/2],t=c-Math.round(d*.35),e=t+d;
      const r1=m(q(1),q(2)),r2=m(q(3),q(0)),nh=(u,v)=>{let x=-(Y[v]-Y[u]),y=X[v]-X[u],z=Math.hypot(x,y)||1;return[x/z,y/z]};
      for(let j=0;j<4;j++)tuong(X[j],Y[j],X[(j+1)%4],Y[(j+1)%4],a,t,i,kieu,kieu?1:j===q(1)||j===q(3)?1:0);
      for(const[u,v,p1,p2]of[[q(0),q(1),r1,r2],[q(2),q(3),r2,r1]]){const[n1,n2]=nh(u,v);dinh(X[u],Y[u],t,i,n1,n2,mai,kieu);dinh(X[v],Y[v],t,i,n1,n2,mai,kieu);dinh(p1[0],p1[1],e,i,n1,n2,mai,kieu);dinh(X[u],Y[u],t,i,n1,n2,mai,kieu);dinh(p1[0],p1[1],e,i,n1,n2,mai,kieu);dinh(p2[0],p2[1],e,i,n1,n2,mai,kieu)}
      for(const[u,v,p]of[[q(1),q(2),r1],[q(3),q(0),r2]]){const[n1,n2]=nh(u,v);dinh(X[u],Y[u],t,i,n1,n2,0,kieu);dinh(X[v],Y[v],t,i,n1,n2,0,kieu);dinh(p[0],p[1],e,i,n1,n2,0,kieu)}
    }else{const lan=mai||a?0:kieu===3?14:8;for(let j=0;j<s;j++){const nho=Math.max(...L)*.72;tuong(X[j],Y[j],X[(j+1)%s],Y[(j+1)%s],a,c+lan,i,kieu,kieu?1:bon?(L[j]<nho||L.every(v=>v>Math.max(...L)*.72)?1:0):1)}
      const T=s===4?[0,1,2,0,2,3]:catTai(X,Y);for(const j of T)dinh(X[j],Y[j],c,i,0,0,mai,kieu);
      if(!mai&&kieu===0&&s===4&&c>65&&r<.75&&muc===16){ // sân thượng, để riêng cuối bộ đệm vì chỉ hiện khi xem gần: tum cầu thang, bồn nước
        const g=(u,v)=>{const ax=X[0]+(X[1]-X[0])*u,ay=Y[0]+(Y[1]-Y[0])*u,bx=X[3]+(X[2]-X[3])*u,by=Y[3]+(Y[2]-Y[3])*u;return[ax+(bx-ax)*v,ay+(by-ay)*v]},dai=L[0]>L[1],h=(a1,b1,a2,b2)=>dai?[g(a1,b1),g(a2,b1),g(a2,b2),g(a1,b2)]:[g(b1,a1),g(b1,a2),g(b2,a2),g(b2,a1)];
        const P=h(.12,.12,.44,.88);them.push([dai?P:P.reverse(),c,c+26,i,0]);
        if(r<.5){const[bx,by]=dai?g(.72,.5):g(.5,.72),R=.85/MPU,Q=[];for(let j=0;j<6;j++)Q.push([bx+R*Math.cos(-j*Math.PI/3),by+R*Math.sin(-j*Math.PI/3)]);them.push([Q,c+6,c+24,i,6])}}
      else if(!mai&&(kieu===2||kieu===3)&&a===0&&s<9){const f=.42,P=X.map((x,j)=>[mx+(x-mx)*f,my+(Y[j]-my)*f]);hop(P,c,c+40,i,kieu===3?3:2)}}
    const g=Math.floor((i+1)*B/D.n);while(mocW.length<=g){mocW.push(nw);mocG.push(ng)}}
  while(mocW.length<=B){mocW.push(nw);mocG.push(ng)}for(const a of them)hop(...a);
  const C=new ArrayBuffer(D.t*6),cu=new Uint16Array(C),cb=new Uint8Array(C);for(let i=0;i<D.t;i++){cu[i*3]=D.cx[i];cu[i*3+1]=D.cy[i];cb[i*6+4]=D.cr[i];cb[i*6+5]=D.ch[i]}
  return{W:new Uint8Array(W.slice(0,nw*16)),G:new Uint8Array(G.slice(0,ng*12)),C:new Uint8Array(C),mocW,mocG,cW:nw,cG:ng,t:D.t,n:n16,tong:D.n,tx,ty,muc}}
