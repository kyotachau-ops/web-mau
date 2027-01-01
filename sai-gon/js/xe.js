// Xe cộ và tàu chạy trên bản đồ. Đường đi lấy từ chính lớp đường và sông của bản đồ, chạy bên phải, đúng chiều đường một chiều.
// Số xe và tốc độ là tranh minh họa, không phải tình trạng giao thông thật. Xe được vẽ to hơn thật cho dễ thấy.
const ZM=1/(40075016.686*Math.cos(10.78*Math.PI/180)),X=l=>(l+180)/360,Y=l=>(1-Math.log(Math.tan(Math.PI/4+l*Math.PI/360))/Math.PI)/2;
const VS=`#version 300 es
precision highp float;uniform mat4 M;uniform vec2 nang;
layout(location=0)in vec3 p;layout(location=1)in vec3 n;layout(location=2)in float s;layout(location=3)in vec4 i;layout(location=4)in vec2 k;flat out vec4 c;
const vec3 T[9]=vec3[9](vec3(.93,.22,.17),vec3(.98,.98,.97),vec3(.16,.47,.86),vec3(1.,.80,.12),vec3(.13,.68,.55),vec3(.97,.50,.16),vec3(.78,.81,.86),vec3(.95,.42,.62),vec3(.22,.24,.32));
void main(){vec2 d=i.zw;mat2 r=mat2(d.x,d.y,-d.y,d.x);vec3 v=p*k.x;vec3 m=s<.5?T[int(k.y)]:s<1.5?vec3(.36,.52,.66):s<2.5?vec3(.15,.15,.22):s<3.5?vec3(.95,.76,.60):s<4.5?vec3(.99,.99,.97):s<5.5?T[int(mod(k.y*5.+2.,8.))]:vec3(.80,.95,1.);
 vec2 q=r*n.xy;float l=n.z>.5?1.08:dot(q,nang)>.1?1.:.84;c=vec4(m*l,s>5.5?1.:s<.5?.93:.89);gl_Position=M*vec4(i.xy+r*v.xy,v.z+.15,1.);}`;
const FS=`#version 300 es
precision mediump float;flat in vec4 c;out vec4 o;void main(){o=c;}`;
// khối hộp: x là chiều tiến, y sang phải, z lên; t là độ thóp của mặt trên
const hop=(o,x0,x1,w,z0,z1,s,t=0,mui=0)=>{const A=[[x0,-w],[x1,-w*(1-mui)],[x1,w*(1-mui)],[x0,w]],B=[[x0+t,-w+t*.4],[x1-t,-w*(1-mui)+t*.4*(1-mui)],[x1-t,w*(1-mui)-t*.4*(1-mui)],[x0+t,w-t*.4]],q=(a,b,c,d,n)=>{for(const v of[a,b,c,a,c,d])o.push(...v,...n,s)};
  for(let i=0;i<4;i++){const j=(i+1)%4;q([...A[i],z0],[...A[j],z0],[...B[j],z1],[...B[i],z1],[[0,-1,0],[1,0,0],[0,1,0],[-1,0,0]][i])}q([...B[0],z1],[...B[1],z1],[...B[2],z1],[...B[3],z1],[0,0,1])};
const MAU=[
  o=>{hop(o,-1.05,1.05,.17,.1,.75,2);hop(o,-.55,.95,.24,.45,.95,0);hop(o,-.45,.12,.30,.95,1.65,5);hop(o,-.32,.12,.22,1.65,2.15,0,.05)}, // xe máy, người lái, mũ bảo hiểm
  o=>{hop(o,-2.2,2.2,.92,.3,1.02,0);hop(o,-1.5,1.05,.80,1.02,1.62,1,.35);hop(o,-1.1,.62,.66,1.62,1.68,0)}, // ô tô
  o=>{hop(o,-5,5,1.3,.35,1.5,0);hop(o,-4.9,4.9,1.26,1.5,2.5,1);hop(o,-5,5,1.3,2.5,3.1,4)}, // xe buýt
  o=>{hop(o,1.2,2.9,1.05,.35,2.2,0,.15);hop(o,-2.9,1.0,1.1,.5,2.7,4)}, // xe tải
  o=>{hop(o,-13,15,3.6,.2,2.6,4,0,.72);hop(o,-10,5,2.9,2.6,5,1);hop(o,-10.6,5.6,3.1,5,5.6,0);hop(o,-7,0,1.9,5.6,7.4,4);const t=[[-13,-3.4],[-13,3.4],[-46,10],[-46,-10]];for(const i of[0,1,2,0,2,3])o.push(...t[i],.05,0,0,1,6)}]; // tàu và vệt nước
const GOC=[X(106.70),Y(10.777)],giam=matchMedia("(prefers-reduced-motion:reduce)").matches;
export function lopXe(m,nang,duoc){ // duoc(): máy có đủ sức vẽ xe không
  let gl,P,U,B=[],L=new Map(),hen=0,khoa="",dong=[0,0],cu=0;const buf=new Float32Array(900*6);
  const bam=a=>{const v=Math.sin(a*127.1)*43758.5453;return v-Math.floor(v)},may=matchMedia("(pointer:coarse)").matches?260:420;
  const cothe=z=>Math.max(1,Math.min(3.4,10/4.5/(512*2**z*ZM)));
  function nap(){hen=0;const z=m.getZoom();if(z<14.2||!duoc()){for(const e of L.values())e.dich=0;khoa="";return}const c=m.getCenter(),s=cothe(z),bac=Math.round(Math.log2(s)*2)/2,k=[c.lng.toFixed(3),c.lat.toFixed(3),bac].join();if(k===khoa&&L.size)return;
    const cx=X(c.lng),cy=Y(c.lat),sb=2**bac,bk=1500*2**(15.3-z)*ZM,R=[];const cu=new Set;
    const them=(f,loai)=>{const g=f.geometry,D=g.type==="LineString"?[g.coordinates]:g.type==="MultiLineString"?g.coordinates:[];for(const d of D){const Q=[];let dai=0,gan=1e9;for(const[a,b]of d){const x=X(a)-GOC[0],y=Y(b)-GOC[1];gan=Math.min(gan,Math.hypot(x+GOC[0]-cx,y+GOC[1]-cy));const q=Q[Q.length-1];if(q)dai+=Math.hypot(x/ZM-q[0],y/ZM-q[1]);Q.push([x/ZM,y/ZM,dai])}
      const h=d[0][0].toFixed(5)+d[0][1].toFixed(5)+d.length;if(gan>bk||dai<30*(loai===2?4:1)||cu.has(h))continue;cu.add(h);R.push({ma:h,Q,dai,gan,loai,mot:f.properties.oneway==="yes",h:bam((d[0][0]*991+d[0][1]*877)%97)})}};
    for(const f of m.querySourceFeatures("n",{sourceLayer:"roads",filter:["in",["get","kind"],["literal",["major_road","highway","minor_road"]]]})){const p=f.properties;if(p.is_tunnel||p.is_link&&0||(p.kind==="minor_road"&&p.kind_detail==="service"))continue;them(f,p.kind==="minor_road"?0:1)}
    for(const f of m.querySourceFeatures("n",{sourceLayer:"water",filter:["==",["get","name"],"Sông Sài Gòn"]}))them(f,2);
    R.sort((a,b)=>a.gan-b.gan);khoa=k;for(const e of L.values())e.dich=0;let dem=0;
    for(const r of R){const lan=r.loai===2?[r.h<.5?[1,.22]:[-1,.22]]:r.loai===0?[[1,.22],[-1,.22]]:r.mot?[[1,-.24],[1,.02],[1,.30]]:[[1,.13],[1,.34],[-1,.13],[-1,.34]];
      lan.forEach(([ch,le],j)=>{const xm=r.loai===0||r.loai===1&&j%2===(r.mot?0:1),ke=r.loai===2?620:(r.loai===0?75:xm?11:30),n=Math.max(r.loai===2?0:1,Math.floor(r.dai/ke));for(let i=0;i<n&&dem<may+(r.loai===2?20:0);i++){const a=bam(r.h*31+j*7.7+i*3.3),b=bam(a*91+i);if(r.loai!==2&&bam(b*57+j)>1/sb)continue;dem++;const ma=r.ma+j+"/"+i,co=L.get(ma);if(co){co.dich=1;co.r=r;continue}
        L.set(ma,{hien:0,dich:1,r,ch,le,v:r.loai===2?9:xm?(r.loai?9:5):7.5,t:(i+.25+a*.5)/n,kieu:r.loai===2?4:xm?0:b<.10?2:b<.20?3:1,mau:kieuMau(b*13%1,xm)})}})}}
  const kieuMau=(a,xm)=>Math.floor(a*(xm?9:8.99)),hoan=()=>{if(!hen)hen=setTimeout(nap,160)};
  return{dem:()=>L.size,nap:()=>{khoa="";nap()},
    mo(g){gl=g;P=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));gl.attachShader(P,x)}gl.linkProgram(P);U={M:gl.getUniformLocation(P,"M"),nang:gl.getUniformLocation(P,"nang")};
      const ib=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,ib);gl.bufferData(gl.ARRAY_BUFFER,buf.byteLength,gl.DYNAMIC_DRAW);
      B=MAU.map(f=>{const o=[];f(o);const v=gl.createVertexArray(),b=gl.createBuffer();gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(o),gl.STATIC_DRAW);[[0,3,0],[1,3,12],[2,1,24]].forEach(([i,n,a])=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,28,a)});return{v,n:o.length/7}});B.ib=ib;gl.bindVertexArray(null);
      m.on("moveend",hoan);m.on("sourcedata",e=>{if(e.sourceId==="n"&&e.tile&&!m.isMoving()){khoa="";hoan()}});hoan()},
    ve(M,z,nhan){if(!L.size||z<14.3)return false;const s=cothe(z)*Math.min(1,(z-14.3)/.4),mpp=1/(512*2**z*ZM),bay=performance.now(),dt=Math.min(.1,(bay-cu)/1000),rong=[Math.max(1.5,(2.4+(z-15)*3.8)*mpp),Math.max(4,(5.2+(z-14)*6.27)*mpp),110],nhom=[[],[],[],[],[]];let con=false;cu=bay;dong[0]+=dt*Math.sqrt(s);dong[1]+=dt; // quãng đường cộng dồn từng khung, nên đổi độ phóng không làm xe nhảy chỗ
     
      for(const[ma,e]of L){if(e.hien!==e.dich){e.hien=giam?e.dich:e.dich?Math.min(1,e.hien+dt*3):Math.max(0,e.hien-dt*3);con=true;if(!e.hien&&!e.dich){L.delete(ma);continue}}if(nhom.reduce((a,b)=>a+b.length,0)>=buf.length-6)break;const r=e.r,cs=r.loai===2?Math.min(1.5,s*.5):s*(e.kieu===0?1.3:1);let d=(e.t*r.dai+dong[r.loai===2?1:0]*e.v)%r.dai;const mep=Math.min(1,Math.min(d,r.dai-d)/(10*cs));if(e.ch<0)d=r.dai-d;const Q=r.Q;let i=1;while(i<Q.length-1&&Q[i][2]<d)i++;const a=Q[i-1],b=Q[i],l=b[2]-a[2]||1,u=(d-a[2])/l,dx=(b[0]-a[0])/l*e.ch,dy=(b[1]-a[1])/l*e.ch,o=e.le*rong[r.loai];
        nhom[e.kieu].push(a[0]+(b[0]-a[0])*u-dy*o,a[1]+(b[1]-a[1])*u+dx*o,dx,dy,cs*mep*e.hien,e.mau)}
      gl.useProgram(P);gl.uniformMatrix4fv(U.M,false,nhan(M,GOC[0],GOC[1],ZM,ZM,ZM));gl.uniform2f(U.nang,...nang);gl.bindBuffer(gl.ARRAY_BUFFER,B.ib);let w=0;const dau=nhom.map(n=>{const a=w;buf.set(n,w);w+=n.length;return a});gl.bufferSubData(gl.ARRAY_BUFFER,0,buf,0,w);
      nhom.forEach((n,i)=>{if(!n.length)return;gl.bindVertexArray(B[i].v);gl.bindBuffer(gl.ARRAY_BUFFER,B.ib);gl.enableVertexAttribArray(3);gl.vertexAttribPointer(3,4,gl.FLOAT,false,24,dau[i]*4);gl.vertexAttribDivisor(3,1);gl.enableVertexAttribArray(4);gl.vertexAttribPointer(4,2,gl.FLOAT,false,24,dau[i]*4+16);gl.vertexAttribDivisor(4,1);gl.drawArraysInstanced(gl.TRIANGLES,0,B[i].n,n.length/6)});return con}}}
