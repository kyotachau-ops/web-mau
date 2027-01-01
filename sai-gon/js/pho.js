// Lớp nhà, mái, cây, bóng đổ. Móng nhà và chiều cao là thật (tệp map/nha.pmtiles, cách gói ở cong-cu/sai-gon/ban-do/5_goi.py);
// màu tường, cửa sổ, kiểu mái do máy tự gán để ra không khí Sài Gòn.
// Kênh alpha không phải độ trong: nó mang "số mặt" để lớp mực (anime.js) kẻ viền đúng cạnh nhà mà không kẻ lên từng ô cửa sổ. Mặt đất là 1.
import {PMTiles} from "../lib/pmtiles.mjs";
import {congTrinh} from "./congtrinh.js";
import {lopXe} from "./xe.js";
import {lamO,TO,BA,LE,CO} from "./dungnha.js";
const N=32768,E=8192,MPU=40075016.686*Math.cos(10.78*Math.PI/180)/N/E,ZM=1/(40075016.686*Math.cos(10.78*Math.PI/180));
const CHUNG=`#version 300 es
precision highp float;precision highp int;
uniform mat4 M;uniform float moc,mpu,o,chon;uniform vec2 nang;uniform vec3 len_;
// mỗi căn tự nhô lên khi tới lượt: len_.x là số căn đang được hiện (có phần lẻ), căn to đứng trước
float nho(float id){if(id==chon)return 1.;float g=clamp((len_.x-id)*len_.y,0.,1.);return g*g*(3.-2.*g);}
float bam(float n){return fract(sin(n*12.9898+o*78.233)*43758.5453);}`;
const SANG=`
float sang(vec2 n){float d=dot(n,nang);return d>.25?1.07:d>-.35?.92:.80;}
vec3 to(vec3 c,float s){return s>=1.?c*s:mix(c*vec3(.72,.75,.92),c,(s-.5)*2.);}`;
const TUONG_V=CHUNG+`
layout(location=0)in vec4 e;layout(location=1)in vec2 bt;layout(location=2)in float id;layout(location=3)in vec2 lo;
out vec2 uv;flat out vec4 tt;flat out vec2 n;flat out float cao,cot,tang;out float z;flat out float day;
void main(){float t=float(gl_VertexID&1),k=float(gl_VertexID>>1);vec2 p=mix(e.xy,e.zw,t),d=e.zw-e.xy;float L=length(d)*mpu,H=(bt.y-bt.x)*.1;
 n=normalize(vec2(-d.y,d.x)+1e-6);z=mix(bt.x,bt.y,k*len_.z)*.1;cao=H;day=bt.x*.1;float kieu=mod(lo.x,8.);
 cot=max(1.,floor(L/(kieu==3.?1.7:kieu==1.?5.:2.9)+.5));tang=max(1.,floor(H/(kieu==1.?5.:3.4)+.5));uv=vec2(t*cot,k*tang);tt=vec4(kieu,lo.y,id,L);
 float g=nho(id);gl_Position=g<=0.?vec4(2.,2.,2.,1.):M*vec4(p,z*moc*g,1.);}`;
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
const v3=L=>L.map(c=>`vec3(${c.map(v=>v.toFixed(2))})`).join();
const MAI_V=CHUNG+`
layout(location=0)in vec2 p;layout(location=1)in float z;layout(location=2)in float id;layout(location=3)in vec2 nn;layout(location=4)in vec2 lo;
out vec2 m;flat out vec2 n;flat out vec3 tt;void main(){m=p*mpu;n=nn;tt=vec3(lo.x,lo.y,id);float g=nho(id);gl_Position=g<=0.?vec4(2.,2.,2.,1.):M*vec4(p,(z-26.*(1.-len_.z))*.1*moc*g,1.);}`;
const MAI_F=CHUNG+SANG+`
in vec2 m;flat in vec2 n;flat in vec3 tt;out vec4 ra;
const vec3 TO[7]=vec3[7](${v3(TO)});
const vec3 BA[5]=vec3[5](${v3(BA)});
void main(){float id=tt.z,h=(floor(tt.x/8.)+.5)/32.,mai=mod(tt.x,8.),kieu=tt.y;vec3 c;float s=1.03;vec2 d=length(n)>.1?normalize(n):vec2(1.,0.);float a=dot(m,vec2(-d.y,d.x)),b=dot(m,d),w=fwidth(a)+fwidth(b),ro=1.-smoothstep(.25,.7,w);
 if(mai==1.){c=TO[int(h*6.99)];float r=fract(a*.8);c*=mix(1.,.86+.24*smoothstep(.1,.5,r)*(1.-smoothstep(.6,.95,r)),ro);c=mix(c,c*.74+vec3(.07,.03,0.),.55*smoothstep(.55,.9,bam(floor(a*.25)+floor(b*.2)*7.+id)));}
 else if(mai==2.){c=h<.5?vec3(.95,.50,.32):vec3(.86,.40,.28);float r=fract(b*1.6),q=fract(a*1.6);c*=mix(1.,(.80+.26*r)*(.90+.14*step(.5,q)),ro);}
 else if(kieu==6.)c=vec3(.93,.95,.98);
 else if(kieu==3.)c=vec3(.70,.75,.80)*(1.-.12*ro*step(.9,max(fract(m.x*.25),fract(m.y*.25))));
 else{c=BA[int(h*4.99)];float g=max(smoothstep(.93,.97,fract(a*.5)),smoothstep(.93,.97,fract(b*.5)));c*=1.-.13*g*ro;c*=.95+.09*bam(floor(m.x*.4)+floor(m.y*.4)*13.);}
 if(length(n)>.1)s=dot(d,nang)>.1?1.10:dot(d,nang)>-.45?.95:.80;
 if(id==chon)c=mix(c,vec3(1.,.72,.05),.8);
 ra=vec4(to(c,s),.46+.30*fract(bam(id+.71)+dot(n,vec2(.31,.47))));}`;
const BONG_T=CHUNG+`uniform vec2 do_;
layout(location=0)in vec4 e;layout(location=1)in vec2 bt;layout(location=2)in float id;void main(){float t=float(gl_VertexID&1),k=float(gl_VertexID>>1),g=nho(id);gl_Position=g<=0.?vec4(2.,2.,2.,1.):M*vec4(mix(e.xy,e.zw,t)+do_*min(mix(bt.x,bt.y,k)*.1,150.)*moc*g,0.,1.);}`;
const BONG_M=CHUNG+`uniform vec2 do_;
layout(location=0)in vec2 p;layout(location=1)in float z;layout(location=2)in float id;void main(){float g=nho(id);gl_Position=g<=0.?vec4(2.,2.,2.,1.):M*vec4(p+do_*min(z*.1,150.)*moc*g,0.,1.);}`;
const BONG_C=CHUNG+`uniform vec2 do_;
layout(location=0)in vec3 v;layout(location=1)in vec2 p;layout(location=2)in vec2 rh;void main(){vec2 r=rh*.1*nho(float(gl_InstanceID));gl_Position=M*vec4(p+(v.xy*r.x/mpu+do_*max(r.y-r.x,1.)+do_*v.z*r.x)*moc,0.,1.);}`;
const BONG_F=`#version 300 es
precision mediump float;out vec4 ra;void main(){ra=vec4(.76,.79,.93,1.);}`;
const BONG_L=CHUNG+`uniform vec2 do_;layout(location=0)in vec3 p;void main(){gl_Position=M*vec4(p.xy+do_*min(p.z,150.)*moc,0.,1.);}`;
// tấm mái phẳng in trên đất; kênh alpha ghi .99 để lớp mực biết đây không phải cỏ hay nước
const NEN_V=`#version 300 es
precision highp float;uniform mat4 M;out vec2 u;void main(){u=vec2(float(gl_VertexID&1),float(gl_VertexID>>1));gl_Position=M*vec4(u*${(8192+2*LE).toFixed(1)}-${LE.toFixed(1)},0.,1.);}`;
const NEN_F=`#version 300 es
precision mediump float;in vec2 u;uniform sampler2D anh;uniform float mo;out vec4 ra;void main(){vec4 t=texture(anh,u);if(t.a<.12)discard;ra=t*mo;}`;
const CAY_V=CHUNG+`
layout(location=0)in vec3 v;layout(location=1)in vec2 p;layout(location=2)in vec2 rh;out vec3 nn;out vec3 q;flat out float h;out float than;
void main(){vec2 r=rh*.1*nho(float(gl_InstanceID));h=bam(float(gl_InstanceID)+.5);than=v.z<-1.5?1.:0.;vec3 a=v;float g=h*6.28;a.xy=mat2(cos(g),-sin(g),sin(g),cos(g))*a.xy;nn=normalize(a*vec3(1.,1.,1.1));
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

function tan(){const v=[],A=7,V=[-.72,-.1,.62],P=(i,j)=>{const a=i/A*6.283+(j&1)*.45,z=V[j],r=Math.sqrt(1-z*z);return[r*Math.cos(a),r*Math.sin(a),z]};
  for(let i=0;i<A;i++){for(let j=0;j<2;j++)v.push(...P(i,j),...P(i+1,j),...P(i,j+1),...P(i+1,j),...P(i+1,j+1),...P(i,j+1));v.push(...P(i,2),...P(i+1,2),0,0,1)}
  for(let i=0;i<3;i++){const a=i*2.094,b=a+2.094,p=[Math.cos(a),Math.sin(a)],q=[Math.cos(b),Math.sin(b)];v.push(...p,-3,...q,-3,...p,-2,...q,-3,...q,-2,...p,-2)}return new Float32Array(v)}
const nhan=(M,x,y,sx,sy,sz)=>{const r=new Float32Array(16);for(let i=0;i<4;i++){r[i]=M[i]*sx;r[4+i]=M[4+i]*sy;r[8+i]=M[8+i]*sz;r[12+i]=M[i]*x+M[4+i]*y+M[12+i]}return r};

export function lopPho(m,url){
  const pm=new PMTiles(url),O=new Map(),S={nang:[-.80,.60],cham:0,muc:matchMedia("(pointer:coarse)").matches&&((navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4)?.6:1,hien:0};const BD=.3;let vTrong,khungCuoi=0,gl,P={},luoi,ds=[],chonO=null,CT=[],giam=matchMedia("(prefers-reduced-motion:reduce)").matches,khung=[];
  const xe=lopXe(m,S.nang,()=>S.muc>=.5);const ct=(v,f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));gl.attachShader(p,x)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const u={};for(const k of["M","moc","mpu","o","chon","nang","do_","quay","len_","anh","mo"])u[k]=gl.getUniformLocation(p,k);return{p,u}};
  const dem=(d,t=gl.ARRAY_BUFFER)=>{const b=gl.createBuffer();gl.bindBuffer(t,b);gl.bufferData(t,d,gl.STATIC_DRAW);return b};
  const vao=(b,bc,ts)=>{const v=gl.createVertexArray();gl.bindVertexArray(v);for(const[i,n,t,nor,off,div,bb]of ts){gl.bindBuffer(gl.ARRAY_BUFFER,bb||b);gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,t,nor,bb?12:bc,off);gl.vertexAttribDivisor(i,div)}gl.bindVertexArray(null);return v};
  const len=h=>{const w=dem(h.W),g=dem(h.G),c=dem(h.C);h.buf=[w,g,c];const vt=d=>vao(w,16,[[0,4,gl.SHORT,false,d,1],[1,2,gl.UNSIGNED_SHORT,false,d+8,1],[2,1,gl.UNSIGNED_SHORT,false,d+12,1],[3,2,gl.UNSIGNED_BYTE,false,d+14,1]]);h.vW=vt(0);h.vT=h.cW>h.mocW.at(-1)?vt(h.mocW.at(-1)*16):null;
    h.vG=vao(g,12,[[0,2,gl.SHORT,false,0,0],[1,1,gl.UNSIGNED_SHORT,false,4,0],[2,1,gl.UNSIGNED_SHORT,false,6,0],[3,2,gl.BYTE,true,8,0],[4,2,gl.UNSIGNED_BYTE,false,10,0]]);
    h.vC=vao(c,6,[[0,3,gl.FLOAT,false,0,0,luoi.b],[1,2,gl.UNSIGNED_SHORT,false,0,1],[2,2,gl.UNSIGNED_BYTE,false,4,1]]);h.W=h.G=h.C=null;
    if(h.nen){gl.activeTexture(gl.TEXTURE0);h.anh=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,h.anh);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.pixelStorei(gl.UNPACK_ALIGNMENT,2);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA4,CO,CO,0,gl.RGBA,gl.UNSIGNED_SHORT_4_4_4_4,h.nen);gl.generateMipmap(gl.TEXTURE_2D);
      for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);if(S.net)gl.texParameterf(gl.TEXTURE_2D,S.net.TEXTURE_MAX_ANISOTROPY_EXT,4);h.nen=null}};
  const don=h=>{if(h?.buf){h.buf.forEach(b=>gl.deleteBuffer(b));[h.vW,h.vG,h.vC,h.vT].forEach(v=>gl.deleteVertexArray(v));h.buf=null}},bo=k=>{const h=O.get(k);don(h);if(h.anh)gl.deleteTexture(h.anh);O.delete(k)},bac=f=>f<=.13?2:f<=.25?4:f<=.5?8:16;
  // dựng nhà ở luồng nền, ô gần làm trước, mỗi lúc tối đa năm ô; trình duyệt cũ không có luồng nền thì làm ngay tại đây
  let bay=0,tho=null;const nhanO=(k,r)=>{bay--;const h=O.get(k);if(h){h.dang=0;if(r){h.moi=r;h.xong=true}else h.rong=true;m.triggerRepaint()}bom()};
  try{tho=new Worker(new URL("tho.js",import.meta.url),{type:"module"});tho.onmessage=e=>nhanO(e.data.k,e.data.r);tho.onerror=()=>{tho=null;bay=0;for(const h of O.values())if(h.dang){h.can=h.dang;h.dang=0}bom()}}catch{tho=null}
  const bom=()=>{while(bay<(tho?5:1)){let g=null,gk;for(const[k,h]of O)if(h.raw&&!h.dang&&h.can>(h.moi||h).muc&&(!g||h.w<g.w)){g=h;gk=k}if(!g)return;bay++;g.dang=g.can;const v={raw:g.raw,muc:g.can,x:g.x,y:g.y,nen:!g.anh&&!g.moi};if(tho)tho.postMessage({k:gk,...v});else setTimeout(()=>{let r=null;try{r=lamO(v)}catch{}nhanO(gk,r)},8)}};
  const goi=(x,y,can,w)=>{const k=x+"/"+y,h=O.get(k);if(h){h.w=w;if(can>h.can){h.can=can;bom()}return}O.set(k,{x,y,can,w,muc:0,f:0,fc:0,mo:0});pm.getZxy(15,x,y).then(r=>{const h=O.get(k);if(!h)return;if(r?.data){h.raw=r.data;bom()}else h.rong=true}).catch(()=>setTimeout(()=>O.delete(k),4000))};
  const mem=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
  function chonOThay(M){const c=m.getCenter(),z=m.getZoom(),cx=(c.lng+180)/360*N,cy=(1-Math.log(Math.tan(Math.PI/4+c.lat*Math.PI/360))/Math.PI)/2*N,R=5,r=[];
    const wc=M[3]*cx/N+M[7]*cy/N+M[15],ppm=512*2**z*ZM;
    for(let y=Math.floor(cy)-R;y<=Math.floor(cy)+R;y++)for(let x=Math.floor(cx)-R;x<=Math.floor(cx)+R;x++){let a=1e9,b=-1e9,cc=1e9,d=-1e9,gan=1e9,tr=0;
      for(const[u,v]of[[0,0],[1,0],[0,1],[1,1]]){const X=(x+u)/N,Y=(y+v)/N,w=M[3]*X+M[7]*Y+M[15];gan=Math.min(gan,w);if(w<=1e-6){tr++;continue}const p=(M[0]*X+M[4]*Y+M[12])/w,q=(M[1]*X+M[5]*Y+M[13])/w;a=Math.min(a,p);b=Math.max(b,p);cc=Math.min(cc,q);d=Math.max(d,q)}
      const giua=x===Math.floor(cx)&&y===Math.floor(cy);if(!giua&&(tr===4||ppm*wc/Math.max(gan,1e-6)<.085&&!tr))continue;if(!giua&&!tr&&(a>1.05||b<-1.05||cc>1.05||d<-1.6))continue;r.push({x,y,w:giua?0:gan,p:ppm*wc/Math.max(gan,wc*.35)})}
    // ô vắt qua ống kính có gan âm, nên so theo d đã chặn dưới. Máy yếu chỉ vẽ 9 ô thì lấy quanh tâm
      const yeu=S.muc<.2,T=yeu?9:30,san=wc*.35;for(const o of r){o.d=Math.max(o.w,san);o.q=yeu?Math.hypot(o.x+.5-cx,o.y+.5-cy):o.w}r.sort((a,b)=>a.q-b.q);const lim=r.length>T?yeu?r[T].q:r[T].w:1e9;r.length=Math.min(r.length,T);
      for(const o of r)o.r=(lim>(yeu?0:san*1.1)?1-mem(lim*.72,lim*.97,yeu?o.q:o.d):1)*mem(.088,.15,ppm*wc/o.d);return r}
  const lop={id:"pho",type:"custom",renderingMode:"3d",
    onAdd(_,g){gl=g;
      // máy không có card đồ họa (vẽ bằng phần mềm) thì bắt đầu ngay ở mức nhẹ nhất
      try{const x=gl.getExtension("WEBGL_debug_renderer_info");if(/swiftshader|llvmpipe|software|basic render/i.test(gl.getParameter(x?x.UNMASKED_RENDERER_WEBGL:gl.RENDERER))){S.muc=.12;if(!/dbg/.test(location.search))setTimeout(()=>m.setPixelRatio(1),0)}}catch{}
      try{S.net=gl.getExtension("EXT_texture_filter_anisotropic");P={nen:ct(NEN_V,NEN_F),tuong:ct(TUONG_V,TUONG_F),mai:ct(MAI_V,MAI_F),cay:ct(CAY_V,CAY_F),ct:ct(CT_V,CT_F),bt:ct(BONG_T,BONG_F),bm:ct(BONG_M,BONG_F),bc:ct(BONG_C,BONG_F),bl:ct(BONG_L,BONG_F)};vTrong=gl.createVertexArray();const t=tan();luoi={b:dem(t),n:t.length/3};
      xe.mo(gl);CT=congTrinh().map(c=>({...c,v:vao(dem(c.dinh),48,[[0,3,gl.FLOAT,false,0,0],[1,3,gl.FLOAT,false,12,0],[2,4,gl.FLOAT,false,24,0],[3,2,gl.FLOAT,false,40,0]]),n:c.dinh.length/12}))}catch(e){S.hong=String(e)}},
    render(_,args){if(S.hong||S.tat)return;const z=m.getZoom();S.hien=mem(12.6,13.9,z);if(z<=12.4)return;const M=args.defaultProjectionData.mainMatrix;ds=chonOThay(M);
      // f: phần nhà đang đứng, chạy liên tục theo cỡ nhà trên màn hình và trễ nhẹ theo thời gian, nên không có lúc nào cả nhóm nhà bật tắt
      const t=performance.now(),dt=Math.min(100,t-(S.cu||t)),tre=giam?1:1-Math.exp(-dt/230),theo=(a,b)=>Math.abs(b-a)<.004?b:a+(b-a)*tre;let dong=false,tai2=S.khoa||khungCuoi>120?99:2;const V=[];
      for(const o of ds){const k=o.x+"/"+o.y,F=Math.min(1,(o.p/1.05)**1.25)*o.r*S.muc;goi(o.x,o.y,bac(Math.min(1,F*(1+BD)*1.12)),o.w);const h=O.get(k);
        if(h.moi){if(tai2-->0){don(h);Object.assign(h,h.moi);h.moi=null;len(h);if(chonO)api.chon(chonO)}else dong=true}if(!h.buf)continue;
        const Fc=Math.min(1,(o.p/1.7)**1.2)*mem(.2,.4,o.p)*o.r*S.muc;V.push({h,k,F:h.muc<16?Math.min(F,h.muc/16/(1+BD)):F,Fc,p:o.p,r:o.r,M:nhan(M,o.x/N,o.y/N,1/N/E,1/N/E,ZM),moc:S.hien,o:(o.x%97)*.13+(o.y%89)*.07})}
      const giu=new Set(ds.map(o=>o.x+"/"+o.y));if(O.size>44)for(const[k,h]of O){if(O.size<=34)break;if(!giu.has(k)&&(h.buf||h.rong)&&!h.dang)bo(k)}
      const cat=(v,f)=>{const u=Math.min(v.h.muc,f*(1+BD)*16/1),i=Math.ceil(u-1e-6);return[v.h.mocW[i]??v.h.mocW.at(-1),v.h.mocG[i]??v.h.mocG.at(-1)]};
      // trần số tam giác: quá thì bớt ở các ô xa, giữ nguyên hai ô gần nhất
      {const nang=v=>{const[w,g]=cat(v,v.F);return(v.p>.3?2:1)*(w*2+g/3)+Math.min(1,v.Fc*(1+BD))*v.h.t*(luoi.n/3+14)},A=V.slice(0,2).reduce((s,v)=>s+nang(v),0),B=V.slice(2).reduce((s,v)=>s+nang(v),0),r=Math.max(.15,(TRAN*(S.muc<.2?.15:1)-A)/B);if(r<1)for(const v of V.slice(2)){v.F*=r;v.Fc*=r}}
      for(const v of V){const h=v.h;h.f=theo(h.f,v.F);h.fc=theo(h.fc,v.Fc);h.mo=theo(h.mo,1);if(h.f!==v.F||h.fc!==v.Fc||h.mo!==1)dong=true;
        [v.w,v.g]=cat(v,h.f);v.len=[h.f*(1+BD)*h.tong,1/(BD*h.tong)];v.lenC=[h.fc*(1+BD)*h.t,1/(BD*h.t+1)];v.c=Math.min(h.t,Math.ceil(v.lenC[0]));v.them=h.muc===16?mem(.72,1,h.f/S.muc):0;v.bong=mem(.24,.5,v.p);v.bongC=mem(.45,.75,v.p);
        v.mo=h.mo*v.r*mem(12.4,13,z)*(1-mem(.86,1,h.f*(1+BD)-BD+.0))}
      S.V=V;const dung_=(p,v)=>{gl.useProgram(p.p);gl.uniform1f(p.u.mpu,MPU);gl.uniform2f(p.u.nang,...S.nang)},dat=(p,v)=>{gl.uniformMatrix4fv(p.u.M,false,v.M);gl.uniform1f(p.u.moc,v.moc);gl.uniform1f(p.u.o,v.o);gl.uniform3f(p.u.len_,...v.len,1);if(p.u.chon)gl.uniform1f(p.u.chon,chonO?.k===v.h?chonO.i:-1)};
      const bd=[-S.nang[0]*.62/MPU,-S.nang[1]*.62/MPU];
      // mái phẳng in trên đất, nằm dưới mọi thứ
      gl.disable(gl.DEPTH_TEST);gl.disable(gl.STENCIL_TEST);gl.disable(gl.CULL_FACE);gl.depthMask(false);gl.enable(gl.BLEND);gl.blendEquation(gl.FUNC_ADD);gl.blendColor(0,0,0,.99);gl.blendFuncSeparate(gl.ONE,gl.ONE_MINUS_SRC_ALPHA,gl.ZERO,gl.CONSTANT_ALPHA);gl.useProgram(P.nen.p);gl.activeTexture(gl.TEXTURE0);gl.uniform1i(P.nen.u.anh,0);gl.bindVertexArray(vTrong);
      for(const v of V)if(v.h.anh&&v.mo>.01){gl.bindTexture(gl.TEXTURE_2D,v.h.anh);gl.uniformMatrix4fv(P.nen.u.M,false,v.M);gl.uniform1f(P.nen.u.mo,v.mo);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
      // bóng đổ: chiếu nhà và cây xuống đất, stencil giữ cho chỗ chồng nhau không tối hai lần
      gl.enable(gl.DEPTH_TEST);gl.depthMask(false);gl.disable(gl.CULL_FACE);gl.enable(gl.STENCIL_TEST);gl.stencilMask(255);gl.clearStencil(0);gl.clear(gl.STENCIL_BUFFER_BIT);gl.stencilFunc(gl.EQUAL,0,255);gl.stencilOp(gl.KEEP,gl.KEEP,gl.INCR);gl.enable(gl.BLEND);gl.blendEquation(gl.FUNC_ADD);gl.blendFuncSeparate(gl.ZERO,gl.SRC_COLOR,gl.ZERO,gl.ONE);
      const gan=S.muc<.2?[]:V.filter(v=>v.bong>0);for(const[p,k]of[[P.bt,0],[P.bm,1],[P.bc,2]]){dung_(p);for(const v of gan){dat(p,v);{const q=k===2?v.bongC:v.bong;gl.uniform2f(p.u.do_,bd[0]*q,bd[1]*q);if(k===2)gl.uniform3f(p.u.len_,...v.lenC,1)}if(k===0){gl.bindVertexArray(v.h.vW);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,v.w)}else if(k===1){gl.bindVertexArray(v.h.vG);gl.drawArrays(gl.TRIANGLES,0,v.g)}else if(v.c&&v.bongC>0){gl.bindVertexArray(v.h.vC);gl.drawArraysInstanced(gl.TRIANGLES,0,42,v.c)}}}
      const ctm=c=>{const a=c.huong*Math.PI/180,x=(c.x+180)/360,y=(1-Math.log(Math.tan(Math.PI/4+c.y*Math.PI/360))/Math.PI)/2,sn=Math.sin(a),cs=Math.cos(a),G=nhan(M,x,y,ZM,ZM,ZM),R=new Float32Array(G);/* x phải, y ra mặt tiền; trục y của bản đồ hướng xuống nam */for(let i=0;i<4;i++){R[i]=G[i]*cs+G[4+i]*sn;R[4+i]=G[i]*sn-G[4+i]*cs}return[R,cs,sn]};
      if(S.hien>0){dung_(P.bl);gl.uniform1f(P.bl.u.moc,S.hien);for(const c of CT){const[R,cs,sn]=ctm(c),a=-S.nang[0]*.62,b=-S.nang[1]*.62;gl.uniformMatrix4fv(P.bl.u.M,false,R);gl.uniform2f(P.bl.u.do_,a*cs+b*sn,a*sn-b*cs);gl.bindVertexArray(c.v);gl.drawArrays(gl.TRIANGLES,0,c.n)}}
      gl.disable(gl.STENCIL_TEST);gl.disable(gl.BLEND);gl.depthMask(true);gl.depthFunc(gl.LEQUAL);
      dung_(P.tuong);for(const v of V){dat(P.tuong,v);gl.bindVertexArray(v.h.vW);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,v.w);if(v.them>0&&v.h.cW>v.h.mocW[16]){gl.uniform3f(P.tuong.u.len_,...v.len,v.them);gl.bindVertexArray(v.h.vT);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,v.h.cW-v.h.mocW[16])}}
      dung_(P.mai);for(const v of V){dat(P.mai,v);gl.bindVertexArray(v.h.vG);gl.drawArrays(gl.TRIANGLES,0,v.g);if(v.them>0&&v.h.cG>v.h.mocG[16]){gl.uniform3f(P.mai.u.len_,...v.len,v.them);gl.drawArrays(gl.TRIANGLES,v.h.mocG[16],v.h.cG-v.h.mocG[16])}}
      dung_(P.cay);for(const v of V)if(v.c){dat(P.cay,v);gl.uniform3f(P.cay.u.len_,...v.lenC,1);gl.bindVertexArray(v.h.vC);gl.drawArraysInstanced(gl.TRIANGLES,0,v.p>.8?luoi.n:luoi.n-18,v.c)}
      if(S.hien>0){dung_(P.ct);gl.uniform1f(P.ct.u.o,0);gl.uniform1f(P.ct.u.moc,S.hien);for(const c of CT){const[R,cs,sn]=ctm(c);gl.uniformMatrix4fv(P.ct.u.M,false,R);gl.uniform2f(P.ct.u.quay,cs,sn);gl.bindVertexArray(c.v);gl.drawArrays(gl.TRIANGLES,0,c.n)}}
      if(S.muc>=.5&&xe.ve(M,z,nhan))dong=true;
      gl.bindVertexArray(null);if(m.painter)m.painter.currentStencilSource=undefined;
      // máy yếu thì vẽ bớt nhà nhỏ ở xa
      // chỉ đo khi khung trước đã hẹn vẽ tiếp, để lúc bản đồ đứng yên không bị tính là chậm. Khung trên 250 ms thì giảm ngay, không đợi đủ mẫu
      if(S.tiep&&S.cu){const d=t-S.cu;khungCuoi=Math.min(d,4000);if(!S.khoa){if(d>250){if(++S.cham>=2){S.cham=0;khung=[];if(S.muc>.14)S.muc=Math.max(.12,S.muc*.55);else if(d>600)S.tat=1;if(S.muc<.4&&m.getPixelRatio()>1&&!S.ha){S.ha=1;const f=()=>m.setPixelRatio(1);m.isMoving()?m.once("moveend",()=>setTimeout(f,0)):setTimeout(f,0)}}}else{khung.push(d);if(khung.length>=24){const tb=khung.sort((a,b)=>a-b)[12];khung=[];S.cham=0;if(tb>42&&S.muc>.35)S.muc*=.8}}}}
      S.tiep=dong||m.isMoving();S.cu=t;
      if(dong)m.triggerRepaint()}};
  const TRAN=matchMedia("(pointer:coarse)").matches?1.6e6:3.2e6;const api={lop,S,O,xe,xem:()=>{let w=0,g=0,c=0,b=0;const z=m.getZoom();for(const h of O.values())if(h.mocW)b+=h.mocW.at(-1)*16+h.mocG.at(-1)*12+h.t*6;let T=0;for(const v of S.V||[]){w+=v.w;g+=v.g;c+=v.c;const q=v.p>.3?2:1;T+=q*(v.w*2+v.g/3)+v.c*(luoi.n/3+14)}return{z,o:ds.length,tuong:w,dinhMai:g,cay:c,MB:+(b/1e6).toFixed(1),Mtam:+(T/1e6).toFixed(2)}},du:()=>ds.length>0&&ds.every(o=>{const h=O.get(o.x+"/"+o.y);return h&&(h.rong||h.buf&&!h.dang&&!h.moi)}),
    // tòa nhà gần điểm đang xem nhất đổi sang vàng
    chon(c){if(!c){chonO=null;return}const x=(c[0]+180)/360*N,y=(1-Math.log(Math.tan(Math.PI/4+c[1]*Math.PI/360))/Math.PI)/2*N,h=O.get(Math.floor(x)+"/"+Math.floor(y));chonO=Object.assign([...c],{});if(!h?.xong)return;const u=(x%1)*E,v=(y%1)*E;let g=1e9,i=-1;for(let j=0;j<h.n;j++){const d=(h.tx[j]-u)**2+(h.ty[j]-v)**2;if(d<g){g=d;i=j}}if(Math.sqrt(g)*MPU<45)Object.assign(chonO,{k:h,i})}};
  return api}
