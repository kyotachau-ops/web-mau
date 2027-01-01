// Lớp nhà, mái, cây, bóng đổ. Móng nhà và chiều cao là thật (tệp map/nha.pmtiles, cách gói ở cong-cu/sai-gon/ban-do/5_goi.py);
// màu tường, cửa sổ, kiểu mái do máy tự gán để ra không khí Sài Gòn.
// Kênh alpha không phải độ trong: nó mang "số mặt" để lớp mực (anime.js) kẻ viền đúng cạnh nhà mà không kẻ lên từng ô cửa sổ. Mặt đất là 1.
import {PMTiles} from "../lib/pmtiles.mjs";
import {congTrinh} from "./congtrinh.js";
import {lopXe} from "./xe.js";
const N=32768,E=8192,MPU=40075016.686*Math.cos(10.78*Math.PI/180)/N/E,ZM=1/(40075016.686*Math.cos(10.78*Math.PI/180));
const CHUNG=`#version 300 es
precision highp float;precision highp int;
uniform mat4 M;uniform float moc,mpu,o,chon;uniform vec2 nang;
float bam(float n){return fract(sin(n*12.9898+o*78.233)*43758.5453);}`;
const SANG=`
float sang(vec2 n){float d=dot(n,nang);return d>.25?1.07:d>-.35?.92:.80;}
vec3 to(vec3 c,float s){return s>=1.?c*s:mix(c*vec3(.72,.75,.92),c,(s-.5)*2.);}`;
const TUONG_V=CHUNG+`
layout(location=0)in vec4 e;layout(location=1)in vec2 bt;layout(location=2)in float id;layout(location=3)in vec2 lo;
out vec2 uv;flat out vec4 tt;flat out vec2 n;flat out float cao,cot,tang;out float z;flat out float day;
void main(){float t=float(gl_VertexID&1),k=float(gl_VertexID>>1);vec2 p=mix(e.xy,e.zw,t),d=e.zw-e.xy;float L=length(d)*mpu,H=(bt.y-bt.x)*.1;
 n=normalize(vec2(-d.y,d.x)+1e-6);z=mix(bt.x,bt.y,k)*.1;cao=H;day=bt.x*.1;float kieu=mod(lo.x,8.);
 cot=max(1.,floor(L/(kieu==3.?1.7:kieu==1.?5.:2.9)+.5));tang=max(1.,floor(H/(kieu==1.?5.:3.4)+.5));uv=vec2(t*cot,k*tang);tt=vec4(kieu,lo.y,id,L);
 gl_Position=M*vec4(p,z*moc,1.);}`;
const TUONG_F=CHUNG+SANG+`
in vec2 uv;flat in vec4 tt;flat in vec2 n;flat in float cao,cot,tang;in float z;flat in float day;out vec4 ra;
const vec3 T[10]=vec3[10](vec3(.97,.91,.79),vec3(.95,.83,.60),vec3(.99,.97,.92),vec3(.80,.89,.86),vec3(.94,.76,.63),vec3(.79,.87,.94),vec3(.85,.82,.77),vec3(.96,.84,.78),vec3(.80,.86,.72),vec3(.90,.74,.55));
const vec3 B[6]=vec3[6](vec3(.89,.24,.18),vec3(.15,.45,.75),vec3(.98,.78,.13),vec3(.12,.58,.45),vec3(.95,.48,.16),vec3(.97,.97,.95));
float hop(vec2 p,vec2 a,vec2 b,vec2 w){vec2 s=smoothstep(a-w,a+w,p)*(1.-smoothstep(b-w,b+w,p));return s.x*s.y;}
void main(){float kieu=tt.x,id=tt.z,h=bam(id),h2=bam(id+.37);vec2 w=fwidth(uv)*.6+1e-4,f=fract(uv),ce=floor(uv);float ro=1.-smoothstep(.22,.6,max(w.x,w.y)),s=sang(n),mat=tt.y;
 vec3 c=T[int(h*9.99)],kinh=mix(vec3(.23,.33,.47),vec3(.46,.62,.76),f.y);float cz=z-day;
 if(kieu==6.){c=vec3(.86,.89,.93)*(.9+.1*step(.5,fract(cz*2.5)));} // bồn nước inox
 else if(kieu==3.){ // tháp kính: soi trời, ô kính đậm nhạt khác nhau
  vec3 a=h<.33?vec3(.36,.60,.74):h<.66?vec3(.42,.66,.70):vec3(.45,.56,.74);float v=clamp(z/120.,0.,1.);c=mix(a*.86,mix(a,vec3(.80,.93,1.),.62),v);
  float q=bam(ce.x*3.1+ce.y*17.7+id);c*=mix(1.,.90+.2*q,ro);c=mix(c,c*.62+.16,(1.-hop(f,vec2(.06,.10),vec2(.94,.96),w))*ro);
  float vet=fract(uv.x/cot*1.3+z*.011+h);c+=.13*smoothstep(.30,.34,vet)*(1.-smoothstep(.52,.56,vet));}
 else{float day1=step(cz,3.3);
  if(kieu==1.){c=mix(c,vec3(.80,.84,.87),.55);c*=1.-.10*ro*step(.72,fract(uv.x*4.));if(cz<1.1)c*=.88;}
  float mo=kieu==2.?1.:kieu==4.?1.:mat;float cv=mo*(kieu==1.?step(cao-2.2,cz):1.);
  if(kieu==0.&&mat<.5)cv=step(.72,bam(ce.x+ce.y*7.+id)); // hông nhà ống gần như kín
  if(day1<.5&&cv>0.){vec2 a=vec2(.22,.26),b=vec2(.78,.80);if(kieu==2.){a=vec2(.12,.20);b=vec2(.88,.86);}if(kieu==0.&&h2>.5){a=vec2(.16,.10);b=vec2(.84,.82);}
   float k=hop(f,a,b,w),kh=hop(f,a-.055,b+.055,w);vec3 cu=kinh;if(bam(ce.x*5.3+ce.y*11.9+id)>.80)cu=vec3(1.,.86,.55);
   cu=mix(cu,cu*.55,(1.-smoothstep(.0,.03+w.x,abs(f.x-.5)))*ro);vec3 g=mix(c,c*.5+.5,.7);
   vec3 x=mix(mix(c,g,kh),cu,k);if((kieu==2.||(kieu==0.&&h2>.35))&&bam(id+ce.x*2.)>.25){float bc=hop(f,vec2(.06,-.1),vec2(.94,.24),w);x=mix(x,mix(c*1.05,vec3(1.),.4)*(.82+.18*step(.35,fract(f.x*9.))),bc);x=mix(x,c*.6,hop(f,vec2(.06,-.08),vec2(.94,.03),w));}
   c=mix(mix(c,mix(c,kinh,.36),cv),x,ro);}
  else if(day1>.5&&kieu==0.&&mat>.5){ // tầng trệt: cửa cuốn, kính tiệm, biển hiệu, mái hiên
   vec3 bh=B[int(h2*5.99)];float k=cz/3.3,cu=step(.4,bam(ce.x+id*3.));vec3 x=mix(vec3(.70,.74,.78)*(.86+.14*step(.5,fract(cz*4.))),kinh*1.15,cu);
   if(k>.68)x=bh*(.94+.1*step(.5,f.x));if(k>.60&&k<=.68)x=bh*.55;if(f.x<.05||f.x>.95)x=c*.8;c=mix(mix(c,bh,.35),x,ro);}
  c=mix(c,c*.72,ro*(1.-smoothstep(0.,.05,abs(f.y-.02)))*step(3.5,cz)*.6);
  if(cz>cao-.55)c=mix(c,vec3(1.),.35);}
 c*=mix(.88,1.,smoothstep(0.,4.,z)); // chân tường tối dần
 if(id==chon)c=mix(c,vec3(1.,.80,.08),.74);
 ra=vec4(to(c,s),.06+.36*fract(bam(id+.11)+dot(n,vec2(.37,.61))));}`;
const MAI_V=CHUNG+`
layout(location=0)in vec2 p;layout(location=1)in float z;layout(location=2)in float id;layout(location=3)in vec2 nn;layout(location=4)in vec2 lo;
out vec2 m;flat out vec2 n;flat out vec3 tt;void main(){m=p*mpu;n=nn;tt=vec3(lo.x,lo.y,id);gl_Position=M*vec4(p,z*.1*moc,1.);}`;
const MAI_F=CHUNG+SANG+`
in vec2 m;flat in vec2 n;flat in vec3 tt;out vec4 ra;
const vec3 TO[7]=vec3[7](vec3(.90,.42,.30),vec3(.42,.66,.86),vec3(.50,.76,.66),vec3(.80,.52,.40),vec3(.80,.84,.88),vec3(.96,.60,.38),vec3(.68,.75,.84));
const vec3 BA[5]=vec3[5](vec3(.84,.81,.75),vec3(.76,.74,.70),vec3(.86,.68,.55),vec3(.72,.78,.72),vec3(.90,.87,.80));
void main(){float id=tt.z,h=bam(id+.53),mai=tt.x,kieu=tt.y;vec3 c;float s=1.03;vec2 d=length(n)>.1?normalize(n):vec2(1.,0.);float a=dot(m,vec2(-d.y,d.x)),b=dot(m,d),w=fwidth(a)+fwidth(b),ro=1.-smoothstep(.25,.7,w);
 if(mai==1.){c=TO[int(h*6.99)];float r=fract(a*.8);c*=mix(1.,.86+.24*smoothstep(.1,.5,r)*(1.-smoothstep(.6,.95,r)),ro);c=mix(c,c*.74+vec3(.07,.03,0.),.55*smoothstep(.55,.9,bam(floor(a*.25)+floor(b*.2)*7.+id)));}
 else if(mai==2.){c=h<.5?vec3(.95,.50,.32):vec3(.86,.40,.28);float r=fract(b*1.6),q=fract(a*1.6);c*=mix(1.,(.80+.26*r)*(.90+.14*step(.5,q)),ro);}
 else if(kieu==6.)c=vec3(.93,.95,.98);
 else if(kieu==3.)c=vec3(.70,.75,.80)*(1.-.12*ro*step(.9,max(fract(m.x*.25),fract(m.y*.25))));
 else{c=BA[int(h*4.99)];float g=max(smoothstep(.93,.97,fract(a*.5)),smoothstep(.93,.97,fract(b*.5)));c*=1.-.13*g*ro;c*=.95+.09*bam(floor(m.x*.4)+floor(m.y*.4)*13.);}
 if(length(n)>.1)s=dot(d,nang)>.1?1.10:dot(d,nang)>-.45?.95:.80;
 if(id==chon)c=mix(c,vec3(1.,.72,.05),.8);
 ra=vec4(to(c,s),.46+.30*fract(bam(id+.71)+dot(n,vec2(.31,.47))));}`;
const BONG_T=CHUNG+`uniform vec2 do_;
layout(location=0)in vec4 e;layout(location=1)in vec2 bt;void main(){float t=float(gl_VertexID&1),k=float(gl_VertexID>>1);gl_Position=M*vec4(mix(e.xy,e.zw,t)+do_*min(mix(bt.x,bt.y,k)*.1,150.)*moc,0.,1.);}`;
const BONG_M=CHUNG+`uniform vec2 do_;
layout(location=0)in vec2 p;layout(location=1)in float z;void main(){gl_Position=M*vec4(p+do_*min(z*.1,150.)*moc,0.,1.);}`;
const BONG_C=CHUNG+`uniform vec2 do_;
layout(location=0)in vec3 v;layout(location=1)in vec2 p;layout(location=2)in vec2 rh;void main(){vec2 r=rh*.1;gl_Position=M*vec4(p+(v.xy*r.x/mpu+do_*max(r.y-r.x,1.)+do_*v.z*r.x)*moc,0.,1.);}`;
const BONG_F=`#version 300 es
precision mediump float;out vec4 ra;void main(){ra=vec4(.76,.79,.93,1.);}`;
const BONG_L=CHUNG+`uniform vec2 do_;layout(location=0)in vec3 p;void main(){gl_Position=M*vec4(p.xy+do_*min(p.z,150.)*moc,0.,1.);}`;
const CAY_V=CHUNG+`
layout(location=0)in vec3 v;layout(location=1)in vec2 p;layout(location=2)in vec2 rh;out vec3 nn;out vec3 q;flat out float h;out float than;
void main(){vec2 r=rh*.1;h=bam(float(gl_InstanceID)+.5);than=v.z<-1.5?1.:0.;vec3 a=v;float g=h*6.28;a.xy=mat2(cos(g),-sin(g),sin(g),cos(g))*a.xy;nn=normalize(a*vec3(1.,1.,1.1));
 a*=1.+.16*sin(a.x*5.+h*9.)*cos(a.z*4.+a.y*5.);float tam=max(r.y-r.x*.85,r.x*.9);vec3 w=than>.5?vec3(a.xy*.14*r.x,v.z<-2.5?0.:tam):vec3(a.xy*r.x,tam+a.z*r.x*.86);q=vec3(a.xy,a.z)*3.2+h*20.;
 gl_Position=M*vec4(p+w.xy/mpu*moc,w.z*moc,1.);}`;
const CAY_F=CHUNG+`in vec3 nn;in vec3 q;flat in float h;in float than;out vec4 ra;
void main(){if(than>.5){ra=vec4(.42,.30,.24,.80);return;}vec3 n=normalize(nn);float l=dot(n,normalize(vec3(nang*.8,.9)))+.30*(sin(q.x*2.1+sin(q.z*1.7))*sin(q.y*2.3+q.z));
 vec3 a=h<.5?vec3(.37,.66,.29):h<.8?vec3(.28,.58,.32):vec3(.52,.72,.29);if(h>.975)a=vec3(.93,.38,.24);else if(h>.955)a=vec3(.72,.52,.84); // phượng, bằng lăng
 vec3 c=l>.62?mix(a*1.18,vec3(.93,.95,.50),.20):l>.18?a:a*vec3(.60,.68,.74);ra=vec4(c,.80+.16*h);}`;
const CT_V=CHUNG+`
layout(location=0)in vec3 p;layout(location=1)in vec3 nn;layout(location=2)in vec4 mau;layout(location=3)in vec2 u;out vec2 uv;flat out vec3 n;flat out vec4 c;uniform vec2 quay;
void main(){uv=u;n=vec3(nn.x*quay.x+nn.y*quay.y,-(nn.y*quay.x-nn.x*quay.y),nn.z);c=mau;gl_Position=M*vec4(p.xy,p.z*moc,1.);}`;
const CT_F=CHUNG+SANG+`in vec2 uv;flat in vec3 n;flat in vec4 c;out vec4 ra;
void main(){vec3 k=c.rgb;vec2 f=fract(uv),w=fwidth(uv)*.6+1e-4;float ro=1.-smoothstep(.25,.6,max(w.x,w.y)),s=n.z>.8?1.05:sang(normalize(n.xy+1e-5));if(n.z>.25&&n.z<=.8)s=min(1.08,s+.14);
 if(c.a==1.){vec2 a=smoothstep(vec2(.28,.18)-w,vec2(.28,.18)+w,f)*(1.-smoothstep(vec2(.72,.70)-w,vec2(.72,.70)+w,f));float v=length((f-vec2(.5,.68))/vec2(.22,.16));float o=max(a.x*a.y,1.-smoothstep(.9,1.1,v));k=mix(k,mix(vec3(.28,.34,.44),k,.15),o*mix(.45,1.,ro));}
 if(c.a==2.){float v=clamp(uv.y/70.,0.,1.);k=mix(k*.84,mix(k,vec3(.84,.95,1.),.6),v);k*=mix(1.,.90+.18*bam(floor(uv.x)*3.1+floor(uv.y)*9.7),ro);float l=step(f.x,.07)+step(f.y,.12);k=mix(k,k*.7+.1,min(l,1.)*ro);}
 if(c.a==3.)k*=mix(1.,.84+.22*fract(uv.y*2.),ro); // ngói
 if(c.a==4.){k=mix(k,vec3(.34,.38,.46),mix(.35,step(.3,f.x)*step(f.x,.7)*step(.12,f.y)*step(f.y,.9),ro));}
 ra=vec4(to(k,s),.05+.9*fract(dot(n,vec3(.37,.61,.23))+dot(c.rgb,vec3(3.1,5.7,7.3))+1.));}`;

// --- dựng hình cho một ô
const tai=b=>{const d=new Uint8Array(b),v=new DataView(b);let o=8;const n=v.getUint16(2,true),t=v.getUint32(4,true);
  const u8=k=>d.subarray(o,o+=k),i16=(k,dau)=>{const r=dau?new Int16Array(k):new Uint16Array(k);for(let i=0;i<k;i++)r[i]=d[o+i]|d[o+k+i]<<8;o+=2*k;return r};
  const sl=u8(n),loai=u8(n),cao=i16(n),chan=i16(n),x0=i16(n,1),y0=i16(n,1);let m=0;for(const a of sl)m+=a-1;const dx=i16(m,1),dy=i16(m,1);
  return{n,t,sl,loai,cao,chan,x0,y0,dx,dy,cx:i16(t),cy:i16(t),cr:u8(t),ch:u8(t)}};
// Cắt đa giác thành tam giác (cắt tai); vòng ngược chiều kim đồng hồ khi y hướng lên
function catTai(X,Y){const n=X.length,I=[...Array(n).keys()],R=[];let dem=0;const cr=(a,b,c)=>(X[b]-X[a])*(Y[c]-Y[a])-(Y[b]-Y[a])*(X[c]-X[a]);
  for(let i=0;I.length>3&&dem<=I.length;){const k=I.length,a=I[(i+k-1)%k],b=I[i%k],c=I[(i+1)%k];let tot=cr(a,b,c)<0;if(tot)for(const p of I){if(p===a||p===b||p===c||X[p]===X[a]&&Y[p]===Y[a]||X[p]===X[c]&&Y[p]===Y[c]||X[p]===X[b]&&Y[p]===Y[b])continue;if(cr(a,b,p)<=0&&cr(b,c,p)<=0&&cr(c,a,p)<=0){tot=false;break}}
    if(tot||cr(a,b,c)===0){R.push(a,b,c);I.splice(i%k,1);dem=0;if(i>=I.length)i=0}else{i=(i+1)%k;dem++}}
  if(I.length===3)R.push(...I);return R}
function dung(D,muc){ // muc: dựng mấy phần 16 số nhà (ô ở xa chỉ cần nhà to), đỡ bộ nhớ và thời gian
  const n16=Math.ceil(D.n*muc/16);
  let W=new ArrayBuffer(1<<20),wi=new Int16Array(W),wu=new Uint16Array(W),wb=new Uint8Array(W),nw=0,G=new ArrayBuffer(1<<20),gi=new Int16Array(G),gu=new Uint16Array(G),gb=new Uint8Array(G),gs=new Int8Array(G),ng=0;
  const noW=()=>{const m=new ArrayBuffer(W.byteLength*2);new Uint8Array(m).set(wb);W=m;wi=new Int16Array(W);wu=new Uint16Array(W);wb=new Uint8Array(W)},noG=()=>{const m=new ArrayBuffer(G.byteLength*2);new Uint8Array(m).set(gb);G=m;gi=new Int16Array(G);gu=new Uint16Array(G);gb=new Uint8Array(G);gs=new Int8Array(G)};
  const tuong=(x0,y0,x1,y1,a,b,id,l,mat)=>{if((nw+1)*16>W.byteLength)noW();const k=nw*8;wi[k]=x0;wi[k+1]=y0;wi[k+2]=x1;wi[k+3]=y1;wu[k+4]=a;wu[k+5]=b;wu[k+6]=id;wb[nw*16+14]=l;wb[nw*16+15]=mat;nw++};
  const dinh=(x,y,z,id,nx,ny,mai,kieu)=>{if((ng+1)*12>G.byteLength)noG();const k=ng*6;gi[k]=x;gi[k+1]=y;gu[k+2]=z;gu[k+3]=id;gs[ng*12+8]=nx*127;gs[ng*12+9]=ny*127;gb[ng*12+10]=mai;gb[ng*12+11]=kieu;ng++};
  const hop=(P,a,b,id,l)=>{for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length];tuong(p[0],p[1],q[0],q[1],a,b,id,l,1)}for(let i=2;i<P.length;i++){dinh(P[0][0],P[0][1],b,id,0,0,0,l);dinh(P[i-1][0],P[i-1][1],b,id,0,0,0,l);dinh(P[i][0],P[i][1],b,id,0,0,0,l)}};
  const mocW=[0],mocG=[0],B=16,tx=new Float32Array(D.n),ty=new Float32Array(D.n);let o=0;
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
      if(!mai&&kieu===0&&s===4&&c>65&&r<.75&&muc===16){ // sân thượng: tum cầu thang, bồn nước
        const g=(u,v)=>{const ax=X[0]+(X[1]-X[0])*u,ay=Y[0]+(Y[1]-Y[0])*u,bx=X[3]+(X[2]-X[3])*u,by=Y[3]+(Y[2]-Y[3])*u;return[ax+(bx-ax)*v,ay+(by-ay)*v]},dai=L[0]>L[1],h=(a1,b1,a2,b2)=>dai?[g(a1,b1),g(a2,b1),g(a2,b2),g(a1,b2)]:[g(b1,a1),g(b1,a2),g(b2,a2),g(b2,a1)];
        const P=h(.12,.12,.44,.88);hop(dai?P:P.reverse(),c,c+26,i,0);
        if(r<.5){const[bx,by]=dai?g(.72,.5):g(.5,.72),R=.85/MPU,Q=[];for(let j=0;j<6;j++)Q.push([bx+R*Math.cos(-j*Math.PI/3),by+R*Math.sin(-j*Math.PI/3)]);hop(Q,c+6,c+24,i,6)}}
      else if(!mai&&(kieu===2||kieu===3)&&a===0&&s<9){const f=.42,P=X.map((x,j)=>[mx+(x-mx)*f,my+(Y[j]-my)*f]);hop(P,c,c+40,i,kieu===3?3:2)}}
    const g=Math.floor((i+1)*B/D.n);while(mocW.length<=g){mocW.push(nw);mocG.push(ng)}}
  while(mocW.length<=B){mocW.push(nw);mocG.push(ng)}
  const C=new ArrayBuffer(D.t*6),cu=new Uint16Array(C),cb=new Uint8Array(C);for(let i=0;i<D.t;i++){cu[i*3]=D.cx[i];cu[i*3+1]=D.cy[i];cb[i*6+4]=D.cr[i];cb[i*6+5]=D.ch[i]}
  return{W:new Uint8Array(W,0,nw*16),G:new Uint8Array(G,0,ng*12),C:new Uint8Array(C),mocW,mocG,t:D.t,n:n16,tx,ty,muc}}
function tan(){const v=[],A=7,V=[-.72,-.1,.62],P=(i,j)=>{const a=i/A*6.283+(j&1)*.45,z=V[j],r=Math.sqrt(1-z*z);return[r*Math.cos(a),r*Math.sin(a),z]};
  for(let i=0;i<A;i++){for(let j=0;j<2;j++)v.push(...P(i,j),...P(i+1,j),...P(i,j+1),...P(i+1,j),...P(i+1,j+1),...P(i,j+1));v.push(...P(i,2),...P(i+1,2),0,0,1)}
  for(let i=0;i<3;i++){const a=i*2.094,b=a+2.094,p=[Math.cos(a),Math.sin(a)],q=[Math.cos(b),Math.sin(b)];v.push(...p,-3,...q,-3,...p,-2,...q,-3,...q,-2,...p,-2)}return new Float32Array(v)}
const nhan=(M,x,y,sx,sy,sz)=>{const r=new Float32Array(16);for(let i=0;i<4;i++){r[i]=M[i]*sx;r[4+i]=M[4+i]*sy;r[8+i]=M[8+i]*sz;r[12+i]=M[i]*x+M[4+i]*y+M[12+i]}return r};

export function lopPho(m,url){
  const pm=new PMTiles(url),O=new Map(),S={nang:[-.80,.60],cham:0,muc:matchMedia("(pointer:coarse)").matches&&((navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4)?.6:1,hien:0},cho=[];let khungCuoi=0,gl,P={},luoi,ds=[],dangDung=false,chonO=null,CT=[],giam=matchMedia("(prefers-reduced-motion:reduce)").matches,khung=[];
  const xe=lopXe(m,S.nang,()=>S.muc>=.5);const ct=(v,f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));gl.attachShader(p,x)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const u={};for(const k of["M","moc","mpu","o","chon","nang","do_","quay"])u[k]=gl.getUniformLocation(p,k);return{p,u}};
  const dem=(d,t=gl.ARRAY_BUFFER)=>{const b=gl.createBuffer();gl.bindBuffer(t,b);gl.bufferData(t,d,gl.STATIC_DRAW);return b};
  const vao=(b,bc,ts)=>{const v=gl.createVertexArray();gl.bindVertexArray(v);for(const[i,n,t,nor,off,div,bb]of ts){gl.bindBuffer(gl.ARRAY_BUFFER,bb||b);gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,t,nor,bb?12:bc,off);gl.vertexAttribDivisor(i,div)}gl.bindVertexArray(null);return v};
  const len=h=>{const w=dem(h.W),g=dem(h.G),c=dem(h.C);h.buf=[w,g,c];h.vW=vao(w,16,[[0,4,gl.SHORT,false,0,1],[1,2,gl.UNSIGNED_SHORT,false,8,1],[2,1,gl.UNSIGNED_SHORT,false,12,1],[3,2,gl.UNSIGNED_BYTE,false,14,1]]);
    h.vG=vao(g,12,[[0,2,gl.SHORT,false,0,0],[1,1,gl.UNSIGNED_SHORT,false,4,0],[2,1,gl.UNSIGNED_SHORT,false,6,0],[3,2,gl.BYTE,true,8,0],[4,2,gl.UNSIGNED_BYTE,false,10,0]]);
    h.vC=vao(c,6,[[0,3,gl.FLOAT,false,0,0,luoi.b],[1,2,gl.UNSIGNED_SHORT,false,0,1],[2,2,gl.UNSIGNED_BYTE,false,4,1]]);h.W=h.G=h.C=null};
  const don=h=>{if(h?.buf){h.buf.forEach(b=>gl.deleteBuffer(b));[h.vW,h.vG,h.vC].forEach(v=>gl.deleteVertexArray(v));h.buf=null}},bo=k=>{don(O.get(k));O.delete(k)},bac=f=>f<=.13?2:f<=.25?4:f<=.5?8:16;
  // dựng ô từng lúc một cho khỏi khựng: tối đa 10 ms mỗi lượt, máy vẽ chậm thì gom nhiều ô cho đỡ vẽ lại
  const lam=()=>{const t0=performance.now(),han=Math.max(10,Math.min(400,(khungCuoi||0)*.5));let ve=false;while(cho.length&&performance.now()-t0<han){const[k,b]=cho.shift(),h=O.get(k);if(!h)continue;if(b){don(h);Object.assign(h,dung(tai(b),h.can),{xong:true,raw:b});if(!h.hien){h.hien=1;h.t0=0}}else h.rong=true;ve=true}
    if(ve){if(chonO)api.chon(chonO);m.triggerRepaint()}if(cho.length)setTimeout(lam,8);else dangDung=false};
  const goi=(x,y,can)=>{const k=x+"/"+y;if(O.has(k))return;O.set(k,{x,y,can});pm.getZxy(15,x,y).then(r=>{if(!O.has(k))return;cho.push([k,r?.data||null]);if(!dangDung){dangDung=true;setTimeout(lam,0)}}).catch(()=>setTimeout(()=>O.delete(k),4000))};
  function chonOThay(M){const c=m.getCenter(),z=m.getZoom(),cx=(c.lng+180)/360*N,cy=(1-Math.log(Math.tan(Math.PI/4+c.lat*Math.PI/360))/Math.PI)/2*N,R=5,r=[];
    const wc=M[3]*cx/N+M[7]*cy/N+M[15],ppm=512*2**z*ZM;
    for(let y=Math.floor(cy)-R;y<=Math.floor(cy)+R;y++)for(let x=Math.floor(cx)-R;x<=Math.floor(cx)+R;x++){let a=1e9,b=-1e9,cc=1e9,d=-1e9,gan=1e9,tr=0;
      for(const[u,v]of[[0,0],[1,0],[0,1],[1,1]]){const X=(x+u)/N,Y=(y+v)/N,w=M[3]*X+M[7]*Y+M[15];gan=Math.min(gan,w);if(w<=1e-6){tr++;continue}const p=(M[0]*X+M[4]*Y+M[12])/w,q=(M[1]*X+M[5]*Y+M[13])/w;a=Math.min(a,p);b=Math.max(b,p);cc=Math.min(cc,q);d=Math.max(d,q)}
      const giua=x===Math.floor(cx)&&y===Math.floor(cy);if(!giua&&(tr===4||ppm*wc/Math.max(gan,1e-6)<.085&&!tr))continue;if(!giua&&!tr&&(a>1.05||b<-1.05||cc>1.05||d<-1.6))continue;r.push({x,y,w:giua?0:gan,p:ppm*wc/Math.max(gan,wc*.35)})}
    return r.sort((a,b)=>a.w-b.w).slice(0,S.muc<.2?9:30)}
  const lop={id:"pho",type:"custom",renderingMode:"3d",
    onAdd(_,g){gl=g;
      // máy không có card đồ họa (vẽ bằng phần mềm) thì bắt đầu ngay ở mức nhẹ nhất
      try{const x=gl.getExtension("WEBGL_debug_renderer_info");if(/swiftshader|llvmpipe|software|basic render/i.test(gl.getParameter(x?x.UNMASKED_RENDERER_WEBGL:gl.RENDERER))){S.muc=.12;if(!/dbg/.test(location.search))setTimeout(()=>m.setPixelRatio(1),0)}}catch{}
      try{P={tuong:ct(TUONG_V,TUONG_F),mai:ct(MAI_V,MAI_F),cay:ct(CAY_V,CAY_F),ct:ct(CT_V,CT_F),bt:ct(BONG_T,BONG_F),bm:ct(BONG_M,BONG_F),bc:ct(BONG_C,BONG_F),bl:ct(BONG_L,BONG_F)};const t=tan();luoi={b:dem(t),n:t.length/3};
      xe.mo(gl);CT=congTrinh().map(c=>({...c,v:vao(dem(c.dinh),48,[[0,3,gl.FLOAT,false,0,0],[1,3,gl.FLOAT,false,12,0],[2,4,gl.FLOAT,false,24,0],[3,2,gl.FLOAT,false,40,0]]),n:c.dinh.length/12}))}catch(e){S.hong=String(e)}},
    render(_,args){if(S.hong||S.tat)return;const z=m.getZoom();S.hien=Math.max(0,Math.min(1,(z-12.5)/.6));if(S.hien<=0)return;const M=args.defaultProjectionData.mainMatrix;ds=chonOThay(M);
      if(z>12.9)ds.forEach(o=>goi(o.x,o.y,bac(Math.min(1,Math.max(.07,(o.p/1.05)**1.25))*S.muc)));const giu=new Set(ds.map(o=>o.x+"/"+o.y));if(O.size>44)for(const k of[...O.keys()]){if(O.size<=34)break;if(!giu.has(k)&&O.get(k).xong)bo(k)}
      const t=performance.now();let dong=false;const V=[];for(const o of ds){const h=O.get(o.x+"/"+o.y);if(!h?.xong)continue;if(h.W)len(h);h.t0||=t;const q=giam?1:Math.min(1,(t-h.t0)/520);if(q<1)dong=true;const f=Math.min(1,Math.max(.07,(o.p/1.05)**1.25))*S.muc,can=bac(f);let k=Math.max(1,Math.ceil(f*16));if(can>h.muc&&h.can<can){h.can=can;cho.push([o.x+"/"+o.y,h.raw]);if(!dangDung){dangDung=true;setTimeout(lam,0)}}k=Math.min(k,h.muc);
        V.push({h,M:nhan(M,o.x/N,o.y/N,1/N/E,1/N/E,ZM),moc:(1-(1-q)**3)*S.hien,k,w:h.mocW[k],g:h.mocG[k],c:o.p<.3?0:Math.floor(h.t*Math.min(1,(o.p/1.7)**1.2)*S.muc),p:o.p,o:(o.x%97)*.13+(o.y%89)*.07})}
      // trần số tam giác: quá thì bớt ở các ô xa, giữ nguyên hai ô gần nhất
      {const nang=v=>(v.p>.3?2:1)*(v.w*2+v.g/3)+v.c*(luoi.n/3+14),A=V.slice(0,2).reduce((s,v)=>s+nang(v),0),B=V.slice(2).reduce((s,v)=>s+nang(v),0),r=Math.max(.15,(TRAN*(S.muc<.2?.15:1)-A)/B);if(r<1)for(const v of V.slice(2)){v.k=Math.max(1,Math.round(v.k*r));v.w=v.h.mocW[v.k];v.g=v.h.mocG[v.k];v.c=Math.floor(v.c*r)}}
      S.V=V;const dung_=(p,v)=>{gl.useProgram(p.p);gl.uniform1f(p.u.mpu,MPU);gl.uniform2f(p.u.nang,...S.nang)},dat=(p,v)=>{gl.uniformMatrix4fv(p.u.M,false,v.M);gl.uniform1f(p.u.moc,v.moc);gl.uniform1f(p.u.o,v.o);if(p.u.chon)gl.uniform1f(p.u.chon,chonO?.k===v.h?chonO.i:-1)};
      const bd=[-S.nang[0]*.62/MPU,-S.nang[1]*.62/MPU];
      // bóng đổ: chiếu nhà và cây xuống đất, stencil giữ cho chỗ chồng nhau không tối hai lần
      gl.enable(gl.DEPTH_TEST);gl.depthMask(false);gl.disable(gl.CULL_FACE);gl.enable(gl.STENCIL_TEST);gl.stencilMask(255);gl.clearStencil(0);gl.clear(gl.STENCIL_BUFFER_BIT);gl.stencilFunc(gl.EQUAL,0,255);gl.stencilOp(gl.KEEP,gl.KEEP,gl.INCR);gl.enable(gl.BLEND);gl.blendEquation(gl.FUNC_ADD);gl.blendFuncSeparate(gl.ZERO,gl.SRC_COLOR,gl.ZERO,gl.ONE);
      const gan=S.muc<.2?[]:V.filter(v=>v.p>.3);for(const[p,k]of[[P.bt,0],[P.bm,1],[P.bc,2]]){dung_(p);gl.uniform2f(p.u.do_,...bd);for(const v of gan){dat(p,v);if(k===0){gl.bindVertexArray(v.h.vW);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,v.w)}else if(k===1){gl.bindVertexArray(v.h.vG);gl.drawArrays(gl.TRIANGLES,0,v.g)}else if(v.c&&v.p>.5){gl.bindVertexArray(v.h.vC);gl.drawArraysInstanced(gl.TRIANGLES,0,42,v.c)}}}
      const ctm=c=>{const a=c.huong*Math.PI/180,x=(c.x+180)/360,y=(1-Math.log(Math.tan(Math.PI/4+c.y*Math.PI/360))/Math.PI)/2,sn=Math.sin(a),cs=Math.cos(a),G=nhan(M,x,y,ZM,ZM,ZM),R=new Float32Array(G);/* x phải, y ra mặt tiền; trục y của bản đồ hướng xuống nam */for(let i=0;i<4;i++){R[i]=G[i]*cs+G[4+i]*sn;R[4+i]=G[i]*sn-G[4+i]*cs}return[R,cs,sn]};
      if(z>12.8){dung_(P.bl);gl.uniform1f(P.bl.u.moc,S.hien);for(const c of CT){const[R,cs,sn]=ctm(c),a=-S.nang[0]*.62,b=-S.nang[1]*.62;gl.uniformMatrix4fv(P.bl.u.M,false,R);gl.uniform2f(P.bl.u.do_,a*cs+b*sn,a*sn-b*cs);gl.bindVertexArray(c.v);gl.drawArrays(gl.TRIANGLES,0,c.n)}}
      gl.disable(gl.STENCIL_TEST);gl.disable(gl.BLEND);gl.depthMask(true);gl.depthFunc(gl.LEQUAL);
      dung_(P.tuong);for(const v of V){dat(P.tuong,v);gl.bindVertexArray(v.h.vW);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,v.w)}
      dung_(P.mai);for(const v of V){dat(P.mai,v);gl.bindVertexArray(v.h.vG);gl.drawArrays(gl.TRIANGLES,0,v.g)}
      dung_(P.cay);for(const v of V)if(v.c){dat(P.cay,v);gl.bindVertexArray(v.h.vC);gl.drawArraysInstanced(gl.TRIANGLES,0,v.p>1.1?luoi.n:luoi.n-18,v.c)}
      if(z>12.8){dung_(P.ct);gl.uniform1f(P.ct.u.o,0);gl.uniform1f(P.ct.u.moc,S.hien);for(const c of CT){const[R,cs,sn]=ctm(c);gl.uniformMatrix4fv(P.ct.u.M,false,R);gl.uniform2f(P.ct.u.quay,cs,sn);gl.bindVertexArray(c.v);gl.drawArrays(gl.TRIANGLES,0,c.n)}}
      if(S.muc>=.5)xe.ve(M,z,nhan);
      gl.bindVertexArray(null);if(m.painter)m.painter.currentStencilSource=undefined;
      // máy yếu thì vẽ bớt nhà nhỏ ở xa
      // chỉ đo khi khung trước đã hẹn vẽ tiếp, để lúc bản đồ đứng yên không bị tính là chậm. Khung trên 250 ms thì giảm ngay, không đợi đủ mẫu
      if(S.tiep&&S.cu){const d=t-S.cu;khungCuoi=Math.min(d,4000);if(!S.khoa){if(d>250){if(++S.cham>=2){S.cham=0;khung=[];if(S.muc>.14)S.muc=Math.max(.12,S.muc*.55);else if(d>600)S.tat=1;if(S.muc<.4&&m.getPixelRatio()>1)setTimeout(()=>m.setPixelRatio(1),0)}}else{khung.push(d);if(khung.length>=24){const tb=khung.sort((a,b)=>a-b)[12];khung=[];S.cham=0;if(tb>42&&S.muc>.35)S.muc*=.8}}}}
      S.tiep=dong||m.isMoving();S.cu=t;
      if(dong)m.triggerRepaint()}};
  const TRAN=matchMedia("(pointer:coarse)").matches?1.6e6:3.2e6;const api={lop,S,O,xe,xem:()=>{let w=0,g=0,c=0,b=0;const z=m.getZoom();for(const h of O.values())if(h.mocW)b+=h.mocW.at(-1)*16+h.mocG.at(-1)*12+h.t*6;let T=0;for(const v of S.V||[]){w+=v.w;g+=v.g;c+=v.c;const q=v.p>.3?2:1;T+=q*(v.w*2+v.g/3)+v.c*(luoi.n/3+14)}return{z,o:ds.length,tuong:w,dinhMai:g,cay:c,MB:+(b/1e6).toFixed(1),Mtam:+(T/1e6).toFixed(2)}},du:()=>ds.length>0&&ds.every(o=>{const h=O.get(o.x+"/"+o.y);return h&&(h.xong||h.rong)}),
    // tòa nhà gần điểm đang xem nhất đổi sang vàng
    chon(c){if(!c){chonO=null;return}const x=(c[0]+180)/360*N,y=(1-Math.log(Math.tan(Math.PI/4+c[1]*Math.PI/360))/Math.PI)/2*N,h=O.get(Math.floor(x)+"/"+Math.floor(y));chonO=Object.assign([...c],{});if(!h?.xong)return;const u=(x%1)*E,v=(y%1)*E;let g=1e9,i=-1;for(let j=0;j<h.n;j++){const d=(h.tx[j]-u)**2+(h.ty[j]-v)**2;if(d<g){g=d;i=j}}if(Math.sqrt(g)*MPU<45)Object.assign(chonO,{k:h,i})}};
  return api}
