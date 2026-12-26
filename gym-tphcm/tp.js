// Thành phố đêm 3D: đường, sông, nhà cao tầng thật từ OpenStreetMap. Nhà thấp là minh họa.
import * as T from "three";
const em=matchMedia("(prefers-reduced-motion:reduce)"),C=h=>new T.Color(h);
// Bầu trời theo giờ tập: [đỉnh trời, chân trời, đất, nước, nhà, độ sáng đèn, sương]
const GIO={
 toi:["#0a1030","#5b3a7e","#0d1633","#1a2f66","#141f44",1,.034],
 sang:["#3a5fa8","#ffb48a","#33436d","#7f8fc4","#4a5a8c",.62,.03],
 ngay:["#2c7fc4","#bfe2ee","#3f6480","#5fa8c9","#6d8ea6",.3,.024],
 chieu:["#2a1f5c","#ff7a59","#2a2350","#6a3f74","#3a2c5e",.95,.032],
 khuya:["#03060f","#131a3d","#060a1a","#0c1634","#0a1129",.72,.036]};
export async function taoThanhPho(canvas,diem){
  const buf=await fetch("map/thanh-pho.bin").then(r=>{if(!r.ok)throw Error("bản đồ "+r.status);return r.arrayBuffer()});
  const nho=innerWidth<800,r=new T.WebGLRenderer({canvas,antialias:!nho||devicePixelRatio<2,powerPreference:"high-performance"});
  r.setPixelRatio(Math.min(devicePixelRatio,2));r.outputColorSpace=T.LinearSRGBColorSpace;
  T.ColorManagement.enabled=false;
  const S=new T.Scene(),cam=new T.PerspectiveCamera(38,1,.03,140);
  const k0=GIO.toi,U={t:{value:0},den:{value:0},song:{value:0},dinh:{value:C(k0[0])},chan:{value:C(k0[1])},dat:{value:C(k0[2])},nuoc:{value:C(k0[3])},nha:{value:C(k0[4])},sang:{value:k0[5]},suong:{value:k0[6]},px:{value:1},xa:{value:20},mat:{value:new T.Vector3()},tam:{value:new T.Vector3()}};
  const CH=`uniform float t,den,sang,suong,px,xa;uniform vec3 dinh,chan,dat,nuoc,nha,mat,tam;
   float bam(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
   float dienKhu(vec2 p){float h=bam(floor(p*1.3+.5));return smoothstep(h-.02,h+.02,den*1.04)*(.86+.14*step(.1,fract(h*7.+t*.02)));}
   vec3 mu(vec3 c,vec3 w){float d=distance(w,mat);float f=1.-exp(-pow(d*suong,1.7));return mix(c,mix(dat,chan,.62),clamp(f,0.,1.));}
   float muA(vec3 w){float d=distance(w,mat);return exp(-pow(d*suong,1.7));}`;
  const M=(v,f,o={})=>new T.ShaderMaterial({uniforms:{...U,...(o.u||{})},vertexShader:CH+v,fragmentShader:CH+f,transparent:!!o.a,depthWrite:!o.a,blending:o.cong?T.AdditiveBlending:T.NormalBlending,side:T.DoubleSide,...(o.m||{})});
  const them=(g,m,o=0)=>{const x=new T.Mesh(g,m);x.frustumCulled=false;x.renderOrder=o;S.add(x);return x};
  // trời
  them(new T.SphereGeometry(110,32,20),M(`varying vec3 p;void main(){p=normalize(position);vec4 q=projectionMatrix*viewMatrix*vec4(position+mat,1.);gl_Position=q.xyww;}`,
   `varying vec3 p;void main(){float h=clamp(p.y*2.3,0.,1.);vec3 c=mix(mix(dat,chan,.62),chan,smoothstep(0.,.07,p.y));c=mix(c,dinh,pow(h,.6));vec2 g=floor(vec2(atan(p.x,p.z)*90.,p.y*130.));float s=step(.9965,bam(g))*smoothstep(.12,.5,p.y);c+=s*.7*smoothstep(.55,.9,sang)*(.6+.4*sin(t*2.+g.x));if(p.y<0.)c=mix(dat,chan,.62);gl_FragColor=vec4(c,1.);}`,{m:{depthWrite:false}}),-9);
  // đất
  const dat=new T.PlaneGeometry(180,180);dat.rotateX(-Math.PI/2);
  them(dat,M(`varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,`varying vec3 w;void main(){float q=exp(-dot(w.xz,w.xz)/90.);vec3 c=dat*(1.+q*.35)+vec3(1.,.55,.25)*q*.055*sang*den;gl_FragColor=vec4(mu(c,w),1.);}`),-8);

  // đọc bản đồ
  const D=new Int16Array(buf),cong=[],lon=[],nuoc=[],doan=[],thap=[];
  for(let i=0;i<D.length;){const c=D[i],n=D[i+1],a=[];i+=2;for(let j=0;j<n;j++,i+=2)a.push([D[i]/500,D[i+1]/500]);
    if(c===98){thap.push([a[0][0],a[0][1],D[i]]);i++}else if(c>=99)nuoc.push([c,a]);
    else for(let j=1;j<n;j++){(c<2?lon:cong).push([a[j-1],a[j],c]);doan.push([a[j-1],a[j],c])}}
  // nước: mảng và dải
  const np=[],ni=[];
  const dai=(a,w,y,p,ix)=>{const b=p.length/3;a.forEach((q,j)=>{const u=a[Math.max(0,j-1)],v=a[Math.min(a.length-1,j+1)];let dx=v[0]-u[0],dz=v[1]-u[1];const L=Math.hypot(dx,dz)||1;dx/=L;dz/=L;p.push(q[0]-dz*w/2,y,q[1]+dx*w/2,q[0]+dz*w/2,y,q[1]-dx*w/2);if(j){const k=b+j*2;ix.push(k-2,k-1,k,k-1,k+1,k)}})};
  nuoc.forEach(([c,a])=>{if(c===99){const v=a.map(q=>new T.Vector2(...q)),b=np.length/3;a.forEach(q=>np.push(q[0],.004,q[1]));T.ShapeUtils.triangulateShape(v,[]).forEach(f=>ni.push(b+f[0],b+f[1],b+f[2]))}else dai(a,(c-100)/200,.004,np,ni)});
  const ng=new T.BufferGeometry();ng.setAttribute("position",new T.Float32BufferAttribute(np,3));ng.setIndex(ni);
  them(ng,M(`varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
   `varying vec3 w;void main(){vec3 v=normalize(mat-w);float fr=pow(1.-v.y,2.);vec3 c=mix(nuoc,chan,fr*.42);float g=bam(floor(w.xz*vec2(70.,24.)+vec2(0.,t*.5)));c+=chan*step(.95,g)*.22*muA(w)*smoothstep(26.,6.,distance(w,mat));gl_FragColor=vec4(mu(c,w),1.);}`,{m:{polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}}),-7);
  // đường nhỏ: nét mảnh; đường lớn: dải sáng
  const lp=new Float32Array(cong.length*6),lc=new Float32Array(cong.length*2);cong.forEach(([a,b,c],i)=>{lp.set([a[0],.01,a[1],b[0],.01,b[1]],i*6);const s=c===2?.95:c===3?.62:.3;lc[i*2]=lc[i*2+1]=s});
  const lg=new T.BufferGeometry();lg.setAttribute("position",new T.BufferAttribute(lp,3));lg.setAttribute("s",new T.BufferAttribute(lc,1));
  const L=new T.LineSegments(lg,M(`attribute float s;varying float k;varying vec3 w;void main(){w=position;k=s;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
   `varying float k;varying vec3 w;void main(){float gan=1./(1.+max(0.,distance(w,mat)-3.)*.07);gl_FragColor=vec4(mix(vec3(1.,.5,.2),vec3(1.,.74,.42),k)*k*gan*sang*dienKhu(w.xz)*muA(w),1.);}`,{a:1,cong:1}));L.frustumCulled=false;L.renderOrder=-5;S.add(L);
  const bp=[],bi=[],bu=[];lon.forEach(([a,b,c])=>{const w=c?.085:.13;let dx=b[0]-a[0],dz=b[1]-a[1];const l=Math.hypot(dx,dz)||1;dx*=w/2/l;dz*=w/2/l;const k=bp.length/3;bp.push(a[0]-dz,.012,a[1]+dx,a[0]+dz,.012,a[1]-dx,b[0]-dz,.012,b[1]+dx,b[0]+dz,.012,b[1]-dx);bu.push(-1,c,1,c,-1,c,1,c);bi.push(k,k+1,k+2,k+1,k+3,k+2)});
  const bg=new T.BufferGeometry();bg.setAttribute("position",new T.Float32BufferAttribute(bp,3));bg.setAttribute("u",new T.Float32BufferAttribute(bu,2));bg.setIndex(bi);
  them(bg,M(`attribute vec2 u;varying vec2 q;varying vec3 w;void main(){w=position;q=u;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
   `varying vec2 q;varying vec3 w;void main(){float d=abs(q.x),v=exp(-d*d*7.)*.75+smoothstep(.2,.0,d)*.6;gl_FragColor=vec4(vec3(1.,.6,.26)*v*sang*dienKhu(w.xz)*muA(w)*.85,1.);}`,{a:1,cong:1}),-4);
  // xe chạy
  const NX=nho?1500:2600,dl=doan.filter(d=>d[2]<4&&Math.hypot(d[0][0]-d[1][0],d[0][1]-d[1][1])>.15),xa=new Float32Array(NX*3),xb=new Float32Array(NX*3),xs=new Float32Array(NX*3);
  let sd=7;const ng2=()=>(sd=(sd*16807)%2147483647)/2147483647;
  for(let i=0;i<NX;i++){const d=dl[Math.floor(ng2()*dl.length)],l=Math.hypot(d[0][0]-d[1][0],d[0][1]-d[1][1]),dao=ng2()<.5,[a,b]=dao?[d[1],d[0]]:d,ox=-(b[1]-a[1])/l*.014,oz=(b[0]-a[0])/l*.014;xa.set([a[0]+ox,.02,a[1]+oz],i*3);xb.set([b[0]+ox,.02,b[1]+oz],i*3);xs.set([(.05+ng2()*.05)/l,ng2(),dao?1:0],i*3)}
  const xg=new T.BufferGeometry();xg.setAttribute("position",new T.BufferAttribute(xa,3));xg.setAttribute("b",new T.BufferAttribute(xb,3));xg.setAttribute("s",new T.BufferAttribute(xs,3));
  const X=new T.Points(xg,M(`attribute vec3 b,s;varying vec3 m;varying float a;void main(){float u=fract(t*s.x*1.6+s.y);vec3 p=mix(position,b,u);m=mix(vec3(1.,.93,.75),vec3(1.,.2,.12),s.z);a=muA(p)*dienKhu(p.xz)*smoothstep(0.,.08,u)*smoothstep(1.,.92,u);vec4 q=viewMatrix*vec4(p,1.);gl_PointSize=clamp(px*26./-q.z,1.5*px,8.*px);gl_Position=projectionMatrix*q;}`,
   `varying vec3 m;varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(m*smoothstep(.5,.0,d)*a*1.5*(.35+.65*sang),1.);}`,{a:1,cong:1}));X.frustumCulled=false;X.renderOrder=-3;S.add(X);
  // nhà: tòa thật có số tầng + nhà thấp minh họa dọc đường
  const nha=thap.map(([x,z,l])=>{const s=l>40?.05:.026+ng2()*.022;return[x,z,l*.0036*1.7,s,s*(.7+ng2()*.6),ng2()*1.5]});
  const dn=doan.filter(d=>d[2]>1&&Math.hypot((d[0][0]+d[1][0])/2,(d[0][1]+d[1][1])/2)<11),NN=nho?9000:15000;
  for(let i=0;i<NN;i++){const d=dn[Math.floor(ng2()*dn.length)],u=ng2(),dx=d[1][0]-d[0][0],dz=d[1][1]-d[0][1],l=Math.hypot(dx,dz)||1,c=(ng2()<.5?-1:1)*(.03+ng2()*.06),x=d[0][0]+dx*u-dz/l*c,z=d[0][1]+dz*u+dx/l*c,tt=Math.exp(-(x*x+(z-1.6)**2)/14);nha.push([x,z,.014+ng2()**3*.05+tt*ng2()**4*.16,.02+ng2()*.03,.02+ng2()*.035,-Math.atan2(dz,dx)])}
  const hg=new T.BoxGeometry(1,1,1);hg.translate(0,.5,0);const H=new T.InstancedMesh(hg,M(`varying vec3 w,n,l;varying float h;void main(){vec4 p=instanceMatrix*vec4(position,1.);w=p.xyz;l=position;h=length(instanceMatrix[1].xyz);n=normalize(mat3(instanceMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*p;}`,
   `varying vec3 w,n,l;varying float h;void main(){float gan=distance(w,mat);vec3 c=nha*(.62+.5*max(0.,dot(n,normalize(vec3(.5,.7,.4)))))+chan*.10*(w.y/.25);float dien=dienKhu(w.xz);
    if(n.y<.5){vec2 o=vec2((l.x+l.z)*7.,w.y*95.);vec2 f=fract(o);float b=bam(floor(o)+floor(w.xz*40.));float cua=step(.18,f.x)*step(f.x,.82)*step(.25,f.y)*step(f.y,.8)*step(.52,b);float tb=.17;float k=mix(cua,tb,smoothstep(2.5,7.,gan));c+=mix(vec3(1.,.72,.38),vec3(.75,.88,1.),step(.86,b))*k*sang*dien*.95;}
    else c+=vec3(1.,.25,.2)*step(.24,h)*step(.5,fract(t*.5+w.x))*.8;
    gl_FragColor=vec4(mu(c,w),1.);}`),nha.length);
  const mx=new T.Matrix4(),qu=new T.Quaternion(),Y=new T.Vector3(0,1,0);nha.forEach((n,i)=>{mx.compose(new T.Vector3(n[0],0,n[1]),qu.setFromAxisAngle(Y,n[5]),new T.Vector3(n[3],n[2],n[4]));H.setMatrixAt(i,mx)});H.frustumCulled=false;H.renderOrder=-6;S.add(H);
  const NG=nho?3600:6000,G=new T.InstancedMesh(hg,H.material,NG);G.count=0;G.frustumCulled=false;G.renderOrder=-6;S.add(G);
  const dk=doan.filter(d=>d[2]>1);
  function phoQuanh(x0,z0){const g=dk.filter(d=>Math.hypot((d[0][0]+d[1][0])/2-x0,(d[0][1]+d[1][1])/2-z0)<2.4);const dai=g.map(d=>Math.hypot(d[0][0]-d[1][0],d[0][1]-d[1][1]));const tong=dai.reduce((a,b)=>a+b,0);let k=0,no=0;
    // rải đều theo chiều dài đường, hai bên, cách nhau chừng 25 m
    const buoc=Math.max(.022,tong*2/NG);g.forEach((d,i)=>{const L=dai[i],dx=(d[1][0]-d[0][0])/L,dz=(d[1][1]-d[0][1])/L;for(no+=L;no>buoc&&k<NG-1;no-=buoc)for(const b of[-1,1]){if(k>=NG)break;const u=L-no+buoc*ng2()*.6,c=b*(.022+(d[2]<4?.012:0)+ng2()*.008);if(ng2()<.12)continue;const x=d[0][0]+dx*u-dz*c,z=d[0][1]+dz*u+dx*c;if(Math.hypot(x-x0,z-z0)<.05)continue;mx.compose(new T.Vector3(x,0,z),qu.setFromAxisAngle(Y,-Math.atan2(dz,dx)),new T.Vector3(.02+ng2()*.014,.012+ng2()**2.5*.05,.016+ng2()*.012));G.setMatrixAt(k++,mx)}});
    G.count=k;G.instanceMatrix.needsUpdate=true}

  // cột sáng cho từng phòng
  const N=diem.length,cg=new T.InstancedBufferGeometry(),pg=new T.PlaneGeometry(1,1);pg.translate(0,.5,0);cg.index=pg.index;cg.attributes.position=pg.attributes.position;cg.attributes.uv=pg.attributes.uv;cg.instanceCount=N;
  const fp=new Float32Array(N*3),fm=new Float32Array(N*3),fb=new Float32Array(N*2);diem.forEach((d,i)=>{fp.set([d.x,0,d.z],i*3);const c=C(d.mau);fm.set([c.r,c.g,c.b],i*3)});
  const aB=new T.InstancedBufferAttribute(fb,2);aB.setUsage(T.DynamicDrawUsage);cg.setAttribute("o",new T.InstancedBufferAttribute(fp,3));cg.setAttribute("m",new T.InstancedBufferAttribute(fm,3));cg.setAttribute("b",aB);
  them(cg,M(`attribute vec3 o,m;attribute vec2 b;varying vec2 q;varying vec3 c;varying vec2 k;void main(){q=uv;c=m;k=b;vec3 d=mat-o;vec2 g=normalize(vec2(-d.z,d.x));float D=distance(mat,o),r=(.013*D+.03)*(1.+b.y*.45),cao=(.085*D+.3)*(1.+b.y*.9)*b.x;vec3 p=o+vec3(g.x,0.,g.y)*position.x*r*2.;p.y+=position.y*cao;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
   `varying vec2 q;varying vec3 c;varying vec2 k;void main(){float d=abs(q.x-.5)*2.;float loi=exp(-d*d*38.),qu=exp(-d*d*5.)*.42;float v=pow(1.-q.y,1.35);gl_FragColor=vec4((mix(c,vec3(1.),loi*.6)*loi*1.25+c*qu)*v*(.35+.65*k.x)*k.x*(1.+k.y*.5),1.);}`,{a:1,cong:1,m:{depthTest:false}}),5);
  // vòng sóng dưới chân
  const vg=cg.clone();const vp=new T.PlaneGeometry(1,1);vp.rotateX(-Math.PI/2);vg.attributes.position=vp.attributes.position;vg.setAttribute("b",aB);vg.instanceCount=N;
  them(vg,M(`attribute vec3 o,m;attribute vec2 b;varying vec2 q;varying vec3 c;varying vec3 k;void main(){q=uv*2.-1.;c=m;k=vec3(b,bam(o.xz));float D=distance(mat,o),r=(.05*D+.1)*(1.+b.y*1.6);gl_Position=projectionMatrix*viewMatrix*vec4(o+position*r+vec3(0.,.02,0.),1.);}`,
   `varying vec2 q;varying vec3 c;varying vec3 k;void main(){float d=length(q),u=fract(t*.45+k.z),v=smoothstep(.09,.0,abs(d-u))*(1.-u);float l=exp(-d*d*26.);gl_FragColor=vec4((c*v*.9+mix(c,vec3(1.),.5)*l)*k.x,1.);}`,{a:1,cong:1,m:{depthTest:false}}),6);
  const bat=new Float32Array(N),chon=new Float32Array(N),tre=new Float32Array(N);
  // vị trí người dùng
  const nh=them(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),M(`uniform vec3 chO;varying vec2 q;void main(){q=uv*2.-1.;float r=.16*distance(mat,chO)+.1;gl_Position=projectionMatrix*viewMatrix*vec4(chO+position*r+vec3(0.,.02,0.),1.);}`,`varying vec2 q;void main(){float d=length(q),u=fract(t*.35);float v=smoothstep(.03,.0,abs(d-.3))*.9+smoothstep(.05,.0,abs(d-u))*(1.-u)*.8+smoothstep(.09,.06,d);gl_FragColor=vec4(vec3(.65,.9,1.)*v,1.);}`,{a:1,cong:1,u:{chO:{value:new T.Vector3()}},m:{depthTest:false}}),4);nh.visible=false;

  // máy quay
  const cq={x:0,z:1,d:30,az:.5,el:.42},dich={...cq};let bay=null,troi=1,lech=[0,0],lechD=[0,0],W=0,HH=0;
  const doi=[];const mau=(u,h)=>{const a=U[u].value.clone(),b=C(h);doi.push(k=>U[u].value.lerpColors(a,b,k))};let doiT=1;
  function gio(k){doi.length=0;const g=GIO[k];["dinh","chan","dat","nuoc","nha"].forEach((u,i)=>mau(u,g[i]));const a=U.sang.value,b=U.suong.value;doi.push(k=>{U.sang.value=a+(g[5]-a)*k;U.suong.value=b+(g[6]-b)*k});doiT=0;if(em.matches){doi.forEach(f=>f(1));doiT=1}thuc()}
  function toi(o,giay=2.6){const a={...cq},b={...dich,...o};let da=b.az-a.az;da=((da+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;b.az=a.az+da;Object.assign(dich,b);if(em.matches||!giay){Object.assign(cq,b);bay=null}else{const xa=Math.hypot(a.x-b.x,a.z-b.z);bay={a,b,u:0,giay,vong:Math.max(0,xa*.9-Math.abs(a.d-b.d)*.3)}}thuc()}
  let denD=0,denV=1;
  const co=()=>{W=innerWidth;HH=innerHeight;r.setSize(W,HH,false);cam.aspect=W/HH;U.px.value=r.getPixelRatio();thuc()};addEventListener("resize",co);
  const v3=new T.Vector3();
  function chieu(x,z,y=0){v3.set(x,y,z).project(cam);return v3.z<1?[(v3.x+1)*W/2,(1-v3.y)*HH/2]:null}
  let truoc=0,id=0,nghi=false,dem=0,moc=0,khi=null;
  function ve(now){id=0;const dt=Math.min(.05,(now-truoc)/1000||.016);truoc=now;U.t.value+=em.matches?0:dt;
    if(bay){bay.u=Math.min(1,bay.u+dt/bay.giay);const u=bay.u,e=u<.5?8*u**4:1-(-2*u+2)**4/2;for(const k in bay.b)cq[k]=bay.a[k]+(bay.b[k]-bay.a[k])*e;cq.d+=Math.sin(Math.PI*e)*bay.vong;if(u>=1)bay=null}
    else{const s=1-Math.exp(-dt*9);for(const k in cq)cq[k]+=(dich[k]-cq[k])*s;if(!em.matches&&troi){dich.az+=dt*.022*troi;cq.az+=dt*.022*troi}}
    if(doiT<1){doiT=Math.min(1,doiT+dt/1.5);const e=1-(1-doiT)**3;doi.forEach(f=>f(e))}
    const dl=denD-U.den.value;if(Math.abs(dl)>.001)U.den.value+=Math.sign(dl)*Math.min(Math.abs(dl),dt*denV);
    for(let i=0;i<N;i++){if(tre[i]>0){tre[i]-=dt;continue}const s=em.matches?1:1-Math.exp(-dt*6);fb[i*2]+=(bat[i]-fb[i*2])*s;fb[i*2+1]+=(chon[i]-fb[i*2+1])*s}aB.needsUpdate=true;
    for(const i of[0,1])lech[i]+=(lechD[i]-lech[i])*(em.matches?1:1-Math.exp(-dt*4));
    U.tam.value.set(cq.x,0,cq.z);cam.position.set(cq.x+cq.d*Math.sin(cq.az)*Math.cos(cq.el),cq.d*Math.sin(cq.el),cq.z+cq.d*Math.cos(cq.az)*Math.cos(cq.el));cam.lookAt(cq.x,0,cq.z);U.mat.value.copy(cam.position);
    cam.near=Math.max(.02,cq.d*.02);cam.setViewOffset(W,HH,-lech[0],-lech[1],W,HH);cam.updateMatrixWorld();
    r.render(S,cam);khi&&khi();
    if(++dem===40){const ms=(now-moc)/40;if(ms>34&&r.getPixelRatio()>.8){r.setPixelRatio(Math.max(.8,r.getPixelRatio()*.75));co()}dem=0;moc=now}
    if(!nghi&&!document.hidden)id=requestAnimationFrame(ve)}
  function thuc(){if(!id){truoc=moc=performance.now();dem=0;id=requestAnimationFrame(ve)}}
  document.addEventListener("visibilitychange",()=>{if(!document.hidden)thuc()});
  // kéo, chụm, lăn chuột
  const ng3=new Map();let choKeo=false,di=0,xoay=null;
  canvas.addEventListener("pointerdown",e=>{ng3.set(e.pointerId,[e.clientX,e.clientY]);di=0;try{canvas.setPointerCapture(e.pointerId)}catch{}});
  canvas.addEventListener("pointermove",e=>{const p=ng3.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];di+=Math.abs(dx)+Math.abs(dy);
    if(ng3.size===2){const q=[...ng3].find(x=>x[0]!==e.pointerId)[1],a=Math.hypot(p[0]-q[0],p[1]-q[1]),b=Math.hypot(e.clientX-q[0],e.clientY-q[1]);const g=Math.atan2(e.clientY-q[1],e.clientX-q[0])-Math.atan2(p[1]-q[1],p[0]-q[0]);if(b>10){dich.d*=a/b;dich.az-=Math.abs(g)<1?g:0}}
    else if(di>6){if(e.shiftKey||e.buttons===2){dich.az-=dx*.005;dich.el+=dy*.004}else{const s=cq.d*.0016*(700/Math.max(500,HH)),c=Math.cos(cq.az),n=Math.sin(cq.az);dich.x-=(dx*c+dy*n*1.5)*s;dich.z-=(-dx*n+dy*c*1.5)*s}}
    ng3.set(e.pointerId,[e.clientX,e.clientY]);if(di>6){bay=null;troi=0}gh();thuc()});
  const gh=()=>{dich.d=Math.min(38,Math.max(1.4,dich.d));dich.el=Math.min(1.35,Math.max(.16,dich.el));dich.x=Math.min(17,Math.max(-17,dich.x));dich.z=Math.min(13,Math.max(-12,dich.z))};
  let cham=null;const nha2=e=>{const p=ng3.get(e.pointerId);ng3.delete(e.pointerId);if(p&&di<=6&&e.type==="pointerup"&&cham){let b=null;diem.forEach((d,i)=>{if(fb[i*2]<.4)return;const g=chieu(d.x,d.z),h=chieu(d.x,d.z,.05*cq.d);if(!g||!h)return;const kx=Math.abs(e.clientX-g[0]),ky=e.clientY<h[1]?h[1]-e.clientY:e.clientY>g[1]?e.clientY-g[1]:0,l=Math.hypot(kx,ky);if(l<30&&(!b||l<b[0]))b=[l,i]});if(b)cham(b[1])}};
  canvas.addEventListener("pointerup",nha2);canvas.addEventListener("pointercancel",nha2);canvas.addEventListener("contextmenu",e=>e.preventDefault());
  canvas.addEventListener("wheel",e=>{e.preventDefault();bay=null;dich.d*=Math.exp(e.deltaY*.0011);gh();thuc()},{passive:false});
  co();
  return{toi,gio,chieu,phoQuanh,
    den(v,giay=1.6){denD=v;denV=1/giay;if(em.matches)U.den.value=v;thuc()},
    bat(f,lan){diem.forEach((d,i)=>{const v=f(d,i);if(v!==bat[i]&&lan&&!em.matches)tre[i]=Math.random()*lan;bat[i]=v});thuc()},
    chon(ds){chon.fill(0);ds.forEach((i,k)=>chon[i]=k?.35:1);thuc()},
    lech(x,y){lechD=[x,y];thuc()},troi(v){troi=v},
    nha(p){nh.visible=!!p;if(p)nh.material.uniforms.chO.value.set(p[0],0,p[1]);thuc()},
    khiCham(f){cham=f},moiKhung(f){khi=f},nghi(v){nghi=v;if(!v)thuc()},dangBay:()=>!!bay,may:cq,thuc};
}
