// Thành phố 3D: đường, sông, hình dáng nhà lấy từ OpenStreetMap. Nhà không có dữ liệu chiều cao thì chiều cao là minh họa.
// Vẽ theo thứ tự: bóng phản chiếu -> cảnh chính (HDR) -> quầng sáng -> chỉnh màu.
import * as T from "three";
const em=matchMedia("(prefers-reduced-motion:reduce)"),C=h=>new T.Color(h),VH=1.7/1000;
const huong=(az,el)=>new T.Vector3(Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el));
// Mỗi giờ một bầu trời. nang: mặt trời hoặc trăng (màu, hướng, cỡ đĩa)
const GIO={
 toi:{dinh:"#050b22",giua:"#1b4785",chan:"#c97f63",dat:"#0b1628",nuoc:"#081a33",nha:"#24395c",nangM:"#9fc0ff",huong:[-1.62,.135],sang:1.12,suong:.05,may:.66,sao:.75,dia:.026,anh:.4},
 sang:{dinh:"#3f74bd",giua:"#f0a892",chan:"#f7c994",dat:"#3d4a63",nuoc:"#4a7497",nha:"#8b90ab",nangM:"#ffbf7a",huong:[-1.35,.13],sang:.5,suong:.05,may:.62,sao:0,dia:.03,anh:.9},
 ngay:{dinh:"#1c66bd",giua:"#6db4e6",chan:"#d9eef5",dat:"#66756c",nuoc:"#2c7793",nha:"#c3cdd2",nangM:"#fff3d6",huong:[-1.0,.62],sang:.12,suong:.032,may:.64,sao:0,dia:.03,anh:.62},
 chieu:{dinh:"#17265e",giua:"#b0476a",chan:"#f58a48",dat:"#2a2440",nuoc:"#31274f",nha:"#5d4468",nangM:"#ff8a3a",huong:[-1.45,.075],sang:.95,suong:.05,may:.68,sao:.15,dia:.042,anh:.95},
 khuya:{dinh:"#01030c",giua:"#0a1c40",chan:"#2b4a78",dat:"#060d1a",nuoc:"#05101f",nha:"#182742",nangM:"#cfe0ff",huong:[-1.5,.24],sang:.72,suong:.05,may:.56,sao:1,dia:.026,anh:.5}};
export async function taoThanhPho(canvas,diem){
  const tai=u=>fetch(u).then(r=>{if(!r.ok)throw Error(u+" "+r.status);return r.arrayBuffer()});
  const[buf,bufN]=await Promise.all([tai("map/thanh-pho.bin"),tai("map/nha.bin").catch(()=>null)]);
  const nho=innerWidth<800,r=new T.WebGLRenderer({canvas,antialias:false,powerPreference:"high-performance"});
  T.ColorManagement.enabled=false;r.outputColorSpace=T.LinearSRGBColorSpace;r.autoClear=false;
  let ti=Math.min(devicePixelRatio,nho?2:1.75),muc=0; // muc: 0 đủ, 1 bỏ phản chiếu, 2 bỏ quầng sáng
  const S=new T.Scene(),cam=new T.PerspectiveCamera(38,1,.03,140),cam2=new T.PerspectiveCamera();cam2.matrixAutoUpdate=cam2.matrixWorldAutoUpdate=false;cam2.layers.set(1);
  const g0=GIO.toi,U={t:{value:0},den:{value:0},px:{value:1},mat:{value:new T.Vector3()},nang:{value:huong(...g0.huong)},lm:{value:null},lmr:{value:null},phan:{value:null},kich:{value:new T.Vector2()},coPhan:{value:1},tan:{value:1}};
  for(const k of["dinh","giua","chan","dat","nuoc","nha","nangM"])U[k]={value:C(g0[k])};for(const k of["sang","suong","may","sao","dia","anh"])U[k]={value:g0[k]};
  const CH=`uniform float t,den,sang,suong,tan,px,may,sao,dia,anh,coPhan;uniform vec3 dinh,giua,chan,dat,nuoc,nha,nangM,nang,mat;uniform vec2 kich;uniform sampler2D lm,lmr,phan;
   float bam(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
   float nh(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(bam(i),bam(i+vec2(1,0)),f.x),mix(bam(i+vec2(0,1)),bam(i+vec2(1,1)),f.x),f.y);}
   float dienKhu(vec2 p){float h=bam(floor(p*1.3+.5));return smoothstep(h-.03,h+.03,den*1.06);}
   vec3 nen(vec3 v){float h=max(v.y,0.);vec3 c=mix(chan,giua,smoothstep(-.03,.15,h));c=mix(c,dinh,smoothstep(.08,.55,h));float d=max(dot(v,nang),0.);c=mix(c,c*.62+giua*.12,(1.-smoothstep(-.4,.9,dot(normalize(v.xz+1e-4),normalize(nang.xz))))*.75);return c+nangM*(pow(d,7.)*.13+pow(d,70.)*.2)*anh;}
   vec3 mu(vec3 c,vec3 w){vec3 v=w-mat;float d=length(v);v/=d;float cao=exp(-w.y*3.);float f=1.-exp(-pow(d*suong*tan,1.6)*(.45+.55*cao));vec3 k=nen(normalize(vec3(v.x,max(v.y,.015),v.z)));return mix(c,k*mix(.8,.95,clamp(anh,0.,1.)),clamp(f,0.,1.));}
   float muA(vec3 w){return exp(-pow(distance(w,mat)*suong*tan,1.6)*.8);}
   vec2 lu(vec3 w){return w.xz/32.+.5;}\n`;
  const M=(v,f,o={})=>new T.ShaderMaterial({uniforms:{...U,...(o.u||{})},vertexShader:CH+v,fragmentShader:CH+f,transparent:!!o.a,depthWrite:!o.a,blending:o.a?T.CustomBlending:T.NoBlending,...(o.a?{blendSrc:T.OneFactor,blendDst:T.OneFactor,blendEquation:T.AddEquation}:{}),side:T.DoubleSide,...(o.m||{})});
  const them=(x,o,guong)=>{x.frustumCulled=false;x.renderOrder=o;if(guong)x.layers.enable(1);S.add(x);return x},luoi=(g,m,o,guong)=>them(new T.Mesh(g,m),o,guong);

  // ——— Bầu trời: mây được trăng, mặt trời và đèn phố hắt sáng ———
  luoi(new T.SphereGeometry(110,40,24),M(`varying vec3 p;void main(){p=position;vec4 q=projectionMatrix*viewMatrix*vec4(position+mat,1.);gl_Position=q.xyww;}`,
   `varying vec3 p;float fbm(vec2 q){float a=.5,s=0.;for(int i=0;i<${nho?4:5};i++){s+=a*nh(q);q=mat2(1.62,1.18,-1.18,1.62)*q+3.1;a*=.5;}return s;}
    void main(){vec3 v=normalize(p);vec3 c=nen(v);
    vec2 g=v.xz/(1.+max(v.y,0.))*190.,gi=floor(g);float b=bam(gi);vec2 o=fract(g)-.5-(vec2(bam(gi+3.),bam(gi+7.))-.5)*.6;c+=step(.955,b)*smoothstep(.16,.0,length(o))*(.55+.45*sin(t*1.7+b*400.))*sao*smoothstep(.05,.3,v.y)*mix(vec3(1.),vec3(.7,.85,1.),bam(gi+1.))*(b-.94)*22.;
    float d=dot(v,nang),r=acos(clamp(d,-1.,1.));float dd=smoothstep(dia,dia*.9,r);vec2 mq=vec2(dot(v,normalize(cross(vec3(0,1,0),nang))),v.y-nang.y)/dia;c=mix(c,nangM*mix(1.7,1.7*(.72+.4*nh(mq*2.2+4.)),step(.4,sao)),dd);
    if(v.y>.0){vec2 q=v.xz/(v.y+.16);q=q*.9+vec2(t*.006,t*.002);float f=fbm(q+fbm(q*1.7)*.55);float n=1.-may;float m=smoothstep(n,n+.34,f)*smoothstep(.0,.09,v.y);
     vec2 l=normalize(nang.xz)*.22;float f2=fbm(q+l+fbm(q*1.7)*.55);float sg=clamp((f-f2)*2.6+.45,0.,1.);
     vec3 toi=mix(giua,dinh,.55)*.62+chan*.05;vec3 sa=mix(nen(vec3(v.x,.05,v.z)),nangM,.5)*(.5+.6*anh);vec3 mc=mix(toi,sa,sg*sg*.85);mc+=chan*sang*.22*exp(-v.y*6.)*(1.-sg*.4);mc+=nangM*pow(max(d,0.),14.)*(1.-m*.75)*.6*anh;
     c=mix(c,mc,m*.86);}
    gl_FragColor=vec4(c,1.);}`,{m:{depthWrite:false,depthFunc:T.LessEqualDepth}}),6,true);

  // ——— Đọc bản đồ ———
  const D=new Int16Array(buf),cong=[],lon=[],nuoc=[],doan=[],thap=[];
  for(let i=0;i<D.length;){const c=D[i],n=D[i+1],a=[];i+=2;for(let j=0;j<n;j++,i+=2)a.push([D[i]/500,D[i+1]/500]);
    if(c===98){thap.push([a[0][0],a[0][1],D[i]]);i++}else if(c>=99)nuoc.push([c,a]);
    else for(let j=1;j<n;j++){(c<2?lon:cong).push([a[j-1],a[j],c]);doan.push([a[j-1],a[j],c])}}
  const VS=`varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`;
  // đường nhỏ, đường lớn
  const lp=new Float32Array(cong.length*6),lc=new Float32Array(cong.length*2);cong.forEach(([a,b,c],i)=>{lp.set([a[0],.004,a[1],b[0],.004,b[1]],i*6);lc[i*2]=lc[i*2+1]=c===2?1:c===3?.7:.36});
  const lg=new T.BufferGeometry();lg.setAttribute("position",new T.BufferAttribute(lp,3));lg.setAttribute("s",new T.BufferAttribute(lc,1));
  const bp=[],bi=[],bu=[];lon.forEach(([a,b,c])=>{const w=c?.036:.05;let dx=b[0]-a[0],dz=b[1]-a[1];const l=Math.hypot(dx,dz)||1;dx*=w/2/l;dz*=w/2/l;const k=bp.length/3;bp.push(a[0]-dz,.007,a[1]+dx,a[0]+dz,.007,a[1]-dx,b[0]-dz,.007,b[1]+dx,b[0]+dz,.007,b[1]-dx);bu.push(-1,0,1,0,-1,l,1,l);bi.push(k,k+1,k+2,k+1,k+3,k+2)});
  const bg=new T.BufferGeometry();bg.setAttribute("position",new T.Float32BufferAttribute(bp,3));bg.setAttribute("u",new T.Float32BufferAttribute(bu,2));bg.setIndex(bi);
  // Nướng bản đồ ánh sáng: đèn đường loang ra vỉa hè và chân nhà
  const nua=r.extensions.has("EXT_color_buffer_float")||r.extensions.has("EXT_color_buffer_half_float")?T.HalfFloatType:T.UnsignedByteType;
  const dich=(w,h,o={})=>new T.WebGLRenderTarget(w,h,{type:nua,depthBuffer:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter,generateMipmaps:false,...o});
  const tamG=new T.BufferGeometry();tamG.setAttribute("position",new T.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));const tam=new T.Mesh(tamG);tam.frustumCulled=false;const SQ=new T.Scene();SQ.add(tam);const cq0=new T.Camera();
  const QV=`varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`,QM=(u,f,o={})=>new T.ShaderMaterial({uniforms:u,vertexShader:QV,fragmentShader:"varying vec2 v;"+f,depthTest:false,depthWrite:false,...o});
  const quet=(m,d,xoa=true)=>{tam.material=m;r.setRenderTarget(d);if(xoa)r.clear();r.render(SQ,cq0)};
  {const B=new T.Scene(),m=new T.ShaderMaterial({vertexShader:`attribute float s;varying float k;void main(){k=s;gl_Position=vec4(position.x/16.,position.z/16.,0.,1.);}`,fragmentShader:`varying float k;void main(){gl_FragColor=vec4(vec3(k),1.);}`,blending:T.CustomBlending,blendEquation:T.MaxEquation,blendSrc:T.OneFactor,blendDst:T.OneFactor,depthTest:false,side:T.DoubleSide});
   const g1=new T.LineSegments(lg,m);const g2=bg.clone();g2.setAttribute("s",new T.Float32BufferAttribute(new Float32Array(bp.length/3).fill(.6),1));const g3=new T.Mesh(g2,m);g1.frustumCulled=g3.frustumCulled=false;B.add(g1,g3);
   const a=dich(2048,2048),b=dich(2048,2048),c=dich(512,512),d=dich(512,512);r.setRenderTarget(a);r.setClearColor(0,1);r.clear();r.render(B,cq0);
   const u={a:{value:null},h:{value:new T.Vector2()}},bl=QM(u,`uniform sampler2D a;uniform vec2 h;void main(){vec4 s=vec4(0.);float q=0.;for(int i=-8;i<=8;i++){float k=exp(-float(i*i)/22.);s+=texture2D(a,v+h*float(i))*k;q+=k;}gl_FragColor=s/q;}`);
   const mo=(x,y,z,k)=>{u.a.value=x.texture;u.h.value.set(k,0);quet(bl,y);u.a.value=y.texture;u.h.value.set(0,k);quet(bl,z)};
   mo(a,b,a,.7/2048);mo(a,d,c,1.6/512);mo(c,d,c,2.4/512);U.lm.value=a.texture;U.lmr.value=c.texture;b.dispose();d.dispose()}

  // ——— Đất ———
  const dat=new T.PlaneGeometry(200,200);dat.rotateX(-Math.PI/2);
  luoi(dat,M(VS,`varying vec3 w;void main(){float d=distance(w,mat),dk=dienKhu(w.xz);float a=texture2D(lm,lu(w)).r,b=texture2D(lmr,lu(w)).r;vec2 e=step(abs(w.xz),vec2(16.));a*=e.x*e.y;b*=e.x*e.y;
    float g=nh(w.xz*9.)*.5+nh(w.xz*31.)*.3;vec3 c=dat*(.7+.5*g)+nangM*max(nang.y,.0)*anh*.12*dat*4.;c=mix(c,dat*vec3(.75,1.25,.8),smoothstep(.06,.0,b)*.5);
    c+=vec3(1.,.56,.24)*(a*.6+b*.34)*sang*dk;gl_FragColor=vec4(mu(c,w),1.);}`),0);
  // ——— Sông: phản chiếu thật ———
  const np=[],ni=[];
  const dai=(a,w,y,p,ix)=>{const b=p.length/3;a.forEach((q,j)=>{const u=a[Math.max(0,j-1)],v=a[Math.min(a.length-1,j+1)];let dx=v[0]-u[0],dz=v[1]-u[1];const L=Math.hypot(dx,dz)||1;dx/=L;dz/=L;p.push(q[0]-dz*w/2,y,q[1]+dx*w/2,q[0]+dz*w/2,y,q[1]-dx*w/2);if(j){const k=b+j*2;ix.push(k-2,k-1,k,k-1,k+1,k)}})};
  nuoc.forEach(([c,a])=>{if(c===99){const v=a.map(q=>new T.Vector2(...q)),b=np.length/3;a.forEach(q=>np.push(q[0],.002,q[1]));T.ShapeUtils.triangulateShape(v,[]).forEach(f=>ni.push(b+f[0],b+f[1],b+f[2]))}else dai(a,(c-100)/200,.002,np,ni)});
  const ng=new T.BufferGeometry();ng.setAttribute("position",new T.Float32BufferAttribute(np,3));ng.setIndex(ni);
  luoi(ng,M(VS,`varying vec3 w;void main(){vec3 v=normalize(mat-w);float d=distance(w,mat),k=1./(1.+d*.22);
    vec2 s=vec2(nh(w.xz*vec2(38.,55.)+t*vec2(.5,.8)),nh(w.xz*vec2(47.,33.)-t*vec2(.7,.4)))-.5;s+=(vec2(nh(w.xz*150.+t),nh(w.zx*150.-t*1.2))-.5)*.6*k;
    vec3 R=vec3(0.);vec2 uv=gl_FragCoord.xy/kich;if(coPhan>.5){for(int i=0;i<5;i++){float j=float(i)-1.5;vec2 q=uv+vec2(s.x*.014,s.y*.05+j*.013*(.4+k))*(.35+k);R+=min(texture2D(phan,clamp(q,.001,.999)).rgb,vec3(3.));}R/=5.;}else{vec3 rv=reflect(-v,normalize(vec3(s.x*.3,1.,s.y*.3)));R=nen(rv)*.8+vec3(1.,.55,.25)*texture2D(lmr,lu(w)).r*sang*den*.6;}
    float f=.22+.78*pow(1.-max(v.y,0.),2.6);vec3 c=mix(nuoc*(.9+s.x*.5),R*1.12,f);
    vec3 hv=normalize(v+nang);c+=nangM*anh*pow(max(dot(normalize(vec3(s.x*.7,1.,s.y*.7)),hv),0.),220.)*(.35+.9*step(sao,.4));
    c+=vec3(1.,.55,.25)*texture2D(lm,lu(w)).r*sang*dienKhu(w.xz)*.14;gl_FragColor=vec4(mu(c,w),1.);}`,{m:{polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}}),1);
  // ——— Đèn đường ———
  them(new T.LineSegments(lg,M(`attribute float s;varying float k;varying vec3 w;void main(){w=position;k=s;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
   `varying float k;varying vec3 w;void main(){float gan=1./(1.+max(0.,distance(w,mat)-2.)*.09);gl_FragColor=vec4(mix(vec3(1.,.46,.16),vec3(1.,.72,.4),k)*k*gan*sang*dienKhu(w.xz)*muA(w)*.6,1.);}`,{a:1})),7);
  luoi(bg,M(`attribute vec2 u;varying vec2 q;varying vec3 w;void main(){w=position;q=u;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
   `varying vec2 q;varying vec3 w;void main(){float d=abs(q.x),fw=fwidth(q.x);float v=exp(-d*d*4.)*.16+smoothstep(.12+fw,.02,abs(d-.72))*.42/(1.+fw*2.);gl_FragColor=vec4(vec3(1.,.6,.27)*v*sang*dienKhu(w.xz)*muA(w),1.);}`,{a:1}),7);
  // ——— Xe chạy ———
  const NX=nho?2200:4200,dl=doan.filter(d=>d[2]<4&&Math.hypot(d[0][0]-d[1][0],d[0][1]-d[1][1])>.1),xa=new Float32Array(NX*3),xb=new Float32Array(NX*3),xs=new Float32Array(NX*3);
  let sd=7;const ng2=()=>(sd=(sd*16807)%2147483647)/2147483647;
  for(let i=0;i<NX;i++){const d=dl[Math.floor(ng2()*dl.length)],l=Math.hypot(d[0][0]-d[1][0],d[0][1]-d[1][1]),dao=ng2()<.5,[a,b]=dao?[d[1],d[0]]:d,ox=-(b[1]-a[1])/l*.013,oz=(b[0]-a[0])/l*.013;xa.set([a[0]+ox,.012,a[1]+oz],i*3);xb.set([b[0]+ox,.012,b[1]+oz],i*3);xs.set([(.03+ng2()*.04)/l,ng2(),dao?1:0],i*3)}
  const xg=new T.BufferGeometry();xg.setAttribute("position",new T.BufferAttribute(xa,3));xg.setAttribute("b",new T.BufferAttribute(xb,3));xg.setAttribute("s",new T.BufferAttribute(xs,3));
  const TRON=`float d=length(gl_PointCoord-.5);`;
  them(new T.Points(xg,M(`attribute vec3 b,s;varying vec3 m;varying float a;void main(){float u=fract(t*s.x*1.6+s.y);vec3 p=mix(position,b,u);m=mix(vec3(1.,.95,.82),vec3(1.,.14,.07),s.z);a=muA(p)*dienKhu(p.xz)*smoothstep(0.,.08,u)*smoothstep(1.,.92,u);vec4 q=viewMatrix*vec4(p,1.);gl_PointSize=clamp(px*15./-q.z,1.3*px,7.*px);gl_Position=projectionMatrix*q;}`,
   `varying vec3 m;varying float a;void main(){${TRON}gl_FragColor=vec4(m*smoothstep(.5,.0,d)*a*2.4*(.25+.75*sang),1.);}`,{a:1})),8);

  // ——— Nhà ———
  const NHA=`varying vec3 w;varying vec4 q; // q: dọc tường (m), cao (m), hạt, loại
   void main(){vec3 n=normalize(cross(dFdx(w),dFdy(w)));if(dot(n,mat-w)<0.)n=-n;float ym=w.y/${VH.toFixed(5)},dk=dienKhu(w.xz),so=q.z;bool mai=q.w>.5&&q.w<1.5;
    float a=texture2D(lm,lu(w)).r,b=texture2D(lmr,lu(w)).r;vec3 nen0=nha*(.72+.45*bam(vec2(so,3.)));
    float tr=.5+.5*n.y;vec3 c=nen0*(mix(dat,giua,tr)*.55+.16)+nen0*nangM*max(dot(n,nang),0.)*anh*1.15+nen0*nangM*anh*.06;c*=.55+.45*smoothstep(0.,14.,ym);
    vec3 am=vec3(1.,.55,.22);
    if(mai){c+=nen0*am*b*sang*dk*.5;c+=vec3(1.,.08,.05)*step(95.,q.y)*pow(.5+.5*sin(t*2.4+so*40.),8.)*.1;}
    else{c+=am*a*exp(-ym/16.)*sang*dk*.62+nen0*am*b*sang*dk*.2;
     vec2 g=vec2(q.x/3.4,ym/3.7);vec2 fw2=fwidth(g);float fw=max(fw2.x,fw2.y),bac=exp2(ceil(log2(max(fw/.42,1.))));g/=bac;float ct=1.-smoothstep(7.,22.,bac);vec2 id=floor(g),f=fract(g);float h=bam(id+floor(so*517.)),tang=bam(vec2(id.y,so*91.));
     float dong=q.y>45.?.42:.3;float bat=step(1.-dong,h)+step(.9,tang)*step(45.,q.y)*step(.25,h);bat=min(bat,1.);float khung=smoothstep(.12,.2,f.x)*smoothstep(.88,.8,f.x)*smoothstep(.2,.28,f.y)*smoothstep(.86,.78,f.y);
     vec3 mc=h>.93?vec3(.62,.82,1.):h>.82?vec3(1.,.9,.72):vec3(1.,.66,.32);
     float tren=step(4.6,ym)*step(ym,q.y-1.);c+=mix(vec3(1.,.72,.42)*dong*.62,mc*bat*khung*(.7+.9*bam(id+9.))*mix(1.,.8,step(1.5,bac)),ct)*sang*dk*tren;c=mix(c,c+nen(reflect(normalize(w-mat),n))*.22,khung*ct*tren*(1.-bat));
     if(q.w<.5&&ym<4.6){float k=bam(vec2(floor(q.x/6.5),so*77.));vec3 bh=k<.2?vec3(1.,.2,.45):k<.36?vec3(.15,.85,1.):k<.48?vec3(.2,1.,.55):k<.6?vec3(1.,.25,.15):vec3(1.,.72,.36);c+=bh*smoothstep(.05,.35,a)*(.35+.9*step(2.9,ym))*sang*dk*1.05*step(.25,k);}
     if(q.w>1.5&&q.w<2.5){float s=smoothstep(.1,.02,abs(fract(q.x/9.)-.5));float len=fract(ym/470.-t*.12);c+=vec3(.55,.82,1.)*(s*(.35+1.5*pow(len,6.))+smoothstep(q.y-9.,q.y,ym)*1.3)*sang*dk;}
     if(q.w>2.5&&q.w<3.5){float s=smoothstep(.12,.02,abs(fract(ym/22.)-.5));c+=vec3(.45,.75,1.)*(s*.5+smoothstep(225.,262.,ym)*1.2)*sang*dk;}
     if(q.w>3.5)c+=mix(vec3(1.,.75,.4),vec3(.4,.8,1.),.5+.5*sin(t*.5))*1.1*sang*dk;}
    gl_FragColor=vec4(mu(c,w),1.);}`;
  const mNha=M(`attribute vec4 a;varying vec3 w;varying vec4 q;void main(){w=position;q=a;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,NHA);
  const vp=[],va=[],vi=[],O=60,oNha=new Set(),oCao=new Set(),o1=(x,z)=>Math.floor(x*1000/O)+","+Math.floor(z*1000/O);
  function tuong(p,h0,h1,loai,hat,dong=true){let d=0;const n=p.length;for(let i=0;i<(dong?n:n-1);i++){const a=p[i],b=p[(i+1)%n],l=Math.hypot(a[0]-b[0],a[1]-b[1])*1000,k=vp.length/3;vp.push(a[0],h0*VH,a[1],b[0],h0*VH,b[1],a[0],h1*VH,a[1],b[0],h1*VH,b[1]);va.push(d,h1,hat,loai,d+l,h1,hat,loai,d,h1,hat,loai,d+l,h1,hat,loai);vi.push(k,k+1,k+2,k+1,k+3,k+2);d+=l}
    const k=vp.length/3;p.forEach(a=>{vp.push(a[0],h1*VH,a[1]);va.push(0,h1,hat,1)});T.ShapeUtils.triangulateShape(p.map(a=>new T.Vector2(...a)),[]).forEach(f=>vi.push(k+f[0],k+f[1],k+f[2]))}
  if(bufN){const N=new Int16Array(bufN);for(let i=0;i<N.length;){const n=N[i],hh=N[i+1],p=[];i+=2;let x=0,z=0;for(let j=0;j<n;j++,i+=2){p.push([N[i]/1000,N[i+1]/1000]);x+=N[i]/1000/n;z+=N[i+1]/1000/n}tuong(p,0,hh,0,ng2());const k=o1(x,z);oNha.add(k);if(hh>40)oCao.add(k)}}
  // Landmark 81: bó ống vuông so le. Bitexco: búp sen có sân bay trực thăng. Cầu Ba Son: trụ nghiêng, dây văng.
  const km=(la,lo)=>[(lo-106.70)*111.32*Math.cos(10.79*Math.PI/180),-(la-10.79)*110.57],L8=km(10.79505,106.72185),BT=km(10.77186,106.70446);
  const vuong=(x,z,s,g=.35)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[x+(a*Math.cos(g)-b*Math.sin(g))*s,z+(a*Math.sin(g)+b*Math.cos(g))*s]);
  [[0,0,440],[1,0,372],[-1,0,392],[0,1,330],[0,-1,350],[1,1,248],[-1,1,292],[1,-1,270],[-1,-1,210]].forEach(([a,b,hh])=>{const g=.35,s=.0205;tuong(vuong(L8[0]+(a*Math.cos(g)-b*Math.sin(g))*s,L8[1]+(a*Math.sin(g)+b*Math.cos(g))*s,s*.49),0,hh,2,.31+a*.1+b*.03)});tuong(vuong(...L8,.0025),440,470,4,.5);tuong(vuong(...L8,.05),0,22,0,.4);
  {const V=28,H=20,b=vp.length/3;for(let i=0;i<=H;i++){const u=i/H,y=u*262,R=.0245*(.8+.5*Math.sin(Math.PI*Math.min(1,u*.9+.08)))*(1-Math.pow(u,5)*.72);for(let j=0;j<=V;j++){const f=j/V*Math.PI*2+u*.5,cx=Math.cos(f),k=1+.16*Math.max(0,Math.cos(f*1));vp.push(BT[0]+cx*R*k,y*VH,BT[1]+Math.sin(f)*R*.82);va.push(j/V*150,262,.62,3);if(i&&j){const c=b+i*(V+1)+j;vi.push(c-V-2,c-V-1,c-1,c-V-1,c,c-1)}}}
   const hp=[];for(let j=0;j<20;j++)hp.push([BT[0]+.036+Math.cos(j/20*6.283)*.0135,BT[1]+Math.sin(j/20*6.283)*.0135]);tuong(hp,188,192,4,.2)}
  const c0=km(10.7806,106.7080),c1=km(10.7836,106.7128),tr=[c0[0]+(c1[0]-c0[0])*.62,c0[1]+(c1[1]-c0[1])*.62];{const dx=c1[0]-c0[0],dz=c1[1]-c0[1],l=Math.hypot(dx,dz),ux=dx/l,uz=dz/l,b=.012;tuong([[c0[0]-uz*b,c0[1]+ux*b],[c1[0]-uz*b,c1[1]+ux*b],[c1[0]+uz*b,c1[1]-ux*b],[c0[0]+uz*b,c0[1]-ux*b]],9,12,4,.7);
   const dinh=[tr[0]+ux*.03,113*VH,tr[1]+uz*.03],day=[];for(let i=1;i<=17;i++){const u=i/17;for(const s of[-1,1])day.push(...[tr[0]-ux*u*l*.58-uz*b*s,12*VH,tr[1]-uz*u*l*.58+ux*b*s],...[dinh[0],dinh[1]*(.5+.5*u),dinh[2]]);if(i%2)day.push(tr[0]+ux*u*l*.3,12*VH,tr[1]+uz*u*l*.3,dinh[0],dinh[1]*(.5+.5*u),dinh[2])}
   const dg=new T.BufferGeometry();dg.setAttribute("position",new T.Float32BufferAttribute(day,3));them(new T.LineSegments(dg,M(VS,`varying vec3 w;void main(){gl_FragColor=vec4(mix(vec3(1.,.7,.35),vec3(.4,.8,1.),.5+.5*sin(t*.6+w.y*20.))*.13*sang*den*muA(w),1.);}`,{a:1})),7,true);
   const k=vp.length/3,e=.005;for(const[x,y,z]of[[tr[0],0,tr[1]],dinh])for(const s of[-1,1])vp.push(x-uz*e*s*2,y,z+ux*e*s*2);for(let i=0;i<4;i++)va.push(0,113,.3,4);vi.push(k,k+1,k+2,k+1,k+3,k+2)}
  const nG=new T.BufferGeometry();nG.setAttribute("position",new T.Float32BufferAttribute(vp,3));nG.setAttribute("a",new T.Float32BufferAttribute(va,4));nG.setIndex(vi);luoi(nG,mNha,3,true);
  // Nhà ngoài vùng có dữ liệu: khối hộp dọc đường
  const hop=[],trong=(x,z)=>!oNha.has(o1(x,z));
  thap.forEach(([x,z,l])=>{if(oCao.has(o1(x,z))||Math.hypot(x-L8[0],z-L8[1])<.08||Math.hypot(x-BT[0],z-BT[1])<.06)return;const s=l>40?.044:.024+ng2()*.018;hop.push([x,z,l*3.6,s,s*(.6+ng2()*.5),ng2()*1.5])});
  const dn=doan.filter(d=>d[2]>1&&Math.hypot((d[0][0]+d[1][0])/2,(d[0][1]+d[1][1])/2)<13),NN=nho?14000:26000;
  for(let i=0;i<NN;i++){const d=dn[Math.floor(ng2()*dn.length)],u=ng2(),dx=d[1][0]-d[0][0],dz=d[1][1]-d[0][1],l=Math.hypot(dx,dz)||1,c=(ng2()<.5?-1:1)*(.018+ng2()*.05),x=d[0][0]+dx*u-dz/l*c,z=d[0][1]+dz*u+dx/l*c;if(!trong(x,z))continue;const tt=Math.exp(-(x*x+(z-1.6)**2)/12);hop.push([x,z,7+ng2()**3*26+tt*ng2()**5*110,.01+ng2()*.02,.012+ng2()*.024,-Math.atan2(dz,dx)])}
  const hg=new T.BoxGeometry(1,1,1);hg.translate(0,.5,0);
  const mHop=M(`varying vec3 w;varying vec4 q;void main(){vec4 p=instanceMatrix*vec4(position,1.);w=p.xyz;float sx=length(instanceMatrix[0].xyz),sz=length(instanceMatrix[2].xyz),h=length(instanceMatrix[1].xyz);q=vec4((abs(normal.x)>.5?position.z*sz:position.x*sx)*1000.+40.,h/${VH.toFixed(5)},bam(instanceMatrix[3].xz*7.),normal.y>.5?1.:0.);gl_Position=projectionMatrix*viewMatrix*p;}`,NHA);
  const mx=new T.Matrix4(),qu=new T.Quaternion(),Y=new T.Vector3(0,1,0),dat1=(m,i,n)=>{mx.compose(new T.Vector3(n[0],0,n[1]),qu.setFromAxisAngle(Y,n[5]),new T.Vector3(n[3],n[2]*VH,n[4]));m.setMatrixAt(i,mx)};
  const H=new T.InstancedMesh(hg,mHop,hop.length);hop.forEach((n,i)=>dat1(H,i,n));them(H,3,!nho);
  const NG=nho?4200:8000,G=new T.InstancedMesh(hg,mHop,NG);G.count=0;them(G,3);
  const dk=doan.filter(d=>d[2]>1);
  function phoQuanh(x0,z0){const R=nho?2:2.8,g=dk.filter(d=>Math.hypot((d[0][0]+d[1][0])/2-x0,(d[0][1]+d[1][1])/2-z0)<R),L0=g.map(d=>Math.hypot(d[0][0]-d[1][0],d[0][1]-d[1][1])),tong=L0.reduce((a,b)=>a+b,0);let k=0,no=0;const buoc=Math.max(.017,tong*2/NG);
    g.forEach((d,i)=>{const L=L0[i],dx=(d[1][0]-d[0][0])/L,dz=(d[1][1]-d[0][1])/L;for(no+=L;no>buoc;no-=buoc)for(const b of[-1,1]){if(k>=NG||ng2()<.1)continue;const u=L-no+buoc*ng2()*.5,c=b*(.018+(d[2]<4?.01:0)+ng2()*.007),x=d[0][0]+dx*u-dz*c,z=d[0][1]+dz*u+dx*c;if(!trong(x,z)||Math.hypot(x-x0,z-z0)<.03)continue;dat1(G,k++,[x,z,7+ng2()**2.6*24,buoc*(.6+ng2()*.35),.014+ng2()*.012,-Math.atan2(dz,dx)])}});
    G.count=k;G.instanceMatrix.needsUpdate=true}

  // ——— Cột sáng của từng phòng ———
  const N=diem.length,cg=new T.InstancedBufferGeometry(),pg=new T.PlaneGeometry(1,1);pg.translate(0,.5,0);cg.index=pg.index;cg.attributes.position=pg.attributes.position;cg.attributes.uv=pg.attributes.uv;cg.instanceCount=N;
  const fp=new Float32Array(N*3),fm=new Float32Array(N*3),fb=new Float32Array(N*3);diem.forEach((d,i)=>{fp.set([d.x,0,d.z],i*3);const c=C(d.mau);fm.set([c.r,c.g,c.b],i*3);fb[i*3+2]=1});
  const aB=new T.InstancedBufferAttribute(fb,3),aM=new T.InstancedBufferAttribute(fm,3);aB.setUsage(T.DynamicDrawUsage);cg.setAttribute("o",new T.InstancedBufferAttribute(fp,3));cg.setAttribute("m",aM);cg.setAttribute("b",aB);
  luoi(cg,M(`attribute vec3 o,m,b;varying vec2 q;varying vec3 c,k;varying float hh;void main(){q=uv;c=m;k=b;vec3 d=mat-o;vec2 g=normalize(vec2(-d.z,d.x));float D=distance(mat,o),r=(.016*D+.02)*(1.+b.y*.5),cao=(.075*D+.3)*(1.+b.y*1.1)*b.x*b.z;hh=cao;vec3 p=o+vec3(g.x,0.,g.y)*position.x*r*2.;p.y+=position.y*cao;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
   `varying vec2 q;varying vec3 c,k;varying float hh;void main(){float d=abs(q.x-.5)*2.;float loi=exp(-d*d*130.),qu=exp(-d*d*7.)*.2;float v=pow(1.-q.y,1.25);float soi=.75+.5*nh(vec2(q.x*9.,q.y*hh*3.-t*1.4));gl_FragColor=vec4((mix(c,vec3(1.),loi*.3)*loi*1.15+c*qu*soi)*v*(.3+.7*k.x)*k.x*(1.+k.y*.5),1.);}`,{a:1,m:{depthTest:false}}),12,true);
  const vg=cg.clone(),vq=new T.PlaneGeometry(1,1);vq.rotateX(-Math.PI/2);vg.attributes.position=vq.attributes.position;vg.setAttribute("b",aB);vg.setAttribute("m",aM);vg.instanceCount=N;
  luoi(vg,M(`attribute vec3 o,m,b;varying vec2 q;varying vec3 c,k;void main(){q=uv*2.-1.;c=m;k=vec3(b.xy,bam(o.xz));float D=distance(mat,o),r=(.05*D+.08)*(1.+b.y*1.7);gl_Position=projectionMatrix*viewMatrix*vec4(o+position*r+vec3(0.,.012,0.),1.);}`,
   `varying vec2 q;varying vec3 c,k;void main(){float d=length(q),u=fract(t*.4+k.z),v=smoothstep(.05,.0,abs(d-u))*(1.-u)*(1.-u);float l=exp(-d*d*30.)*1.1+exp(-d*d*5.)*.22*smoothstep(1.,.6,d);gl_FragColor=vec4((c*v*1.2+mix(c,vec3(1.),.35)*l)*k.x,1.);}`,{a:1,m:{depthTest:false}}),11);
  const bat=new Float32Array(N),chon=new Float32Array(N),cao=new Float32Array(N).fill(1),tre=new Float32Array(N);
  const nhaO=luoi(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),M(`uniform vec3 chO;varying vec2 q;void main(){q=uv*2.-1.;float r=.14*distance(mat,chO)+.06;gl_Position=projectionMatrix*viewMatrix*vec4(chO+position*r+vec3(0.,.012,0.),1.);}`,`varying vec2 q;void main(){float d=length(q),u=fract(t*.35);float v=smoothstep(.025,.0,abs(d-.3))+smoothstep(.04,.0,abs(d-u))*(1.-u)*.8+smoothstep(.1,.06,d)*1.4;gl_FragColor=vec4(vec3(.5,.85,1.)*v,1.);}`,{a:1,u:{chO:{value:new T.Vector3()}},m:{depthTest:false}}),10);nhaO.visible=false;

  // ——— Cầu ánh sáng nối các điểm ———
  const cT={value:0};let cM=null;const mC=M(`attribute vec3 a,b,m;attribute vec2 s;uniform float cT;varying vec3 c;varying vec2 q;vec3 P(float u){vec3 p=mix(a,b,u);p.y+=4.*u*(1.-u)*(distance(a,b)*.24+.05)+.02;return p;}
   void main(){c=m;q=s;vec4 A=projectionMatrix*viewMatrix*vec4(P(s.x),1.),B=projectionMatrix*viewMatrix*vec4(P(s.x+.01),1.);vec2 d=(B.xy/B.w-A.xy/A.w)*kich;d=normalize(d+1e-5);A.xy+=vec2(-d.y,d.x)*s.y*px*7./kich*A.w;gl_Position=A;}`,
   `uniform float cT;varying vec3 c;varying vec2 q;void main(){float l=exp(-q.y*q.y*9.);float x=fract(q.x*1.-t*.42);gl_FragColor=vec4(c*l*(.5+2.2*pow(x,9.))*step(q.x,cT),1.);}`,{a:1,u:{cT},m:{depthTest:false}});
  function cung(ds){if(cM){S.remove(cM);cM.geometry.dispose();cM=null}cT.value=em.matches?1:0;if(!ds?.length)return thuc();const g=new T.BufferGeometry(),A={position:[],a:[],b:[],m:[],s:[]},ix=[];ds.forEach(([a,b,h])=>{const c=C(h),k=A.s.length/2;for(let i=0;i<=56;i++)for(const s of[-1,1]){A.position.push(0,0,0);A.a.push(a[0],0,a[1]);A.b.push(b[0],0,b[1]);A.m.push(c.r,c.g,c.b);A.s.push(i/56,s)}for(let i=0;i<56;i++){const j=k+i*2;ix.push(j,j+1,j+2,j+1,j+3,j+2)}});for(const k in A)g.setAttribute(k,new T.Float32BufferAttribute(A[k],k==="s"?2:3));g.setIndex(ix);cM=luoi(g,mC,13,true);thuc()}
  // ——— Pháo hoa ———
  const NP=9,NH=nho?90:130,DU=5,pT={value:99},pp=[],ps=[],po=[];const MP=["#ffc861","#ff5d8f","#6fe3ff","#fff1cf","#8dff9e","#ff8a3c"].map(C);
  for(let i=0;i<NP;i++)for(let j=0;j<NH;j++){const z=ng2()*2-1,f=ng2()*6.283,k=Math.sqrt(1-z*z),v=.72+ng2()*.28;for(let e=0;e<DU;e++){pp.push(k*Math.cos(f)*v,z*v,k*Math.sin(f)*v);ps.push(i,e/DU,ng2());const c=MP[(i*5+(j%7===0?1:0))%6];po.push(c.r,c.g,c.b)}}
  const fg=new T.BufferGeometry();fg.setAttribute("position",new T.Float32BufferAttribute(pp,3));fg.setAttribute("s",new T.Float32BufferAttribute(ps,3));fg.setAttribute("m",new T.Float32BufferAttribute(po,3));
  const phaoU={pT,pO:{value:new T.Vector4(0,0,0,1)}},F=them(new T.Points(fg,M(`uniform float pT;uniform vec4 pO;attribute vec3 s,m;varying vec3 c;varying float a;void main(){float i=s.x,t0=i*.42+bam(vec2(i,2.))*.35,T=pT-t0-s.y*.16;vec3 g=vec3(bam(vec2(i,5.))-.5,bam(vec2(i,8.)),bam(vec2(i,11.))-.5);vec3 o=pO.xyz+vec3(g.x*1.7,.3+g.y*.42,g.z*1.7)*pO.w;float R=pO.w*(.24+.12*bam(vec2(i,14.)));vec3 p=o+position*R*(1.-exp(-T*2.6));p.y-=R*.16*T*T;c=m;a=step(0.,T)*pow(max(0.,1.-T/2.3),1.6)*(1.-s.y*.85)*(T>1.1?.5+.5*sin(T*50.+s.z*90.):1.)+step(0.,T)*exp(-T*9.)*2.;vec4 q=viewMatrix*vec4(p,1.);gl_PointSize=px*(3.4-s.y*1.8);gl_Position=projectionMatrix*q;}`,
   `varying vec3 c;varying float a;void main(){${TRON}gl_FragColor=vec4(mix(c,vec3(1.),min(a*.3,.6))*smoothstep(.5,.1,d)*a*2.2,1.);}`,{a:1,u:phaoU,m:{depthTest:false}})),14,true);F.visible=false;
  function phao(x,z,co=1){if(em.matches)return;phaoU.pO.value.set(x,0,z,co);pT.value=0;F.visible=true;thuc()}

  // ——— Quầng sáng và chỉnh màu ———
  let chinh,guong,qs=[];const uH={a:{value:null},h:{value:new T.Vector2()},ng:{value:0}},uL={a:{value:null},h:{value:new T.Vector2()}},uK={a:{value:null},b:{value:null},co:{value:1},t:U.t,ti:{value:1}};
  const xuong=QM(uH,`uniform sampler2D a;uniform vec2 h;uniform float ng;vec3 s(vec2 p){vec3 c=min(texture2D(a,p).rgb,vec3(6.));if(ng>0.){float m=max(c.r,max(c.g,c.b));c*=smoothstep(ng,ng+.7,m);}return c;}void main(){gl_FragColor=vec4((s(v)*4.+s(v+h)+s(v-h)+s(v+vec2(h.x,-h.y))+s(v+vec2(-h.x,h.y)))/8.,1.);}`),
   len=QM(uL,`uniform sampler2D a;uniform vec2 h;vec3 s(float x,float y){return texture2D(a,v+h*vec2(x,y)).rgb;}void main(){gl_FragColor=vec4((s(-2.,0.)+s(2.,0.)+s(0.,2.)+s(0.,-2.)+2.*(s(-1.,1.)+s(1.,1.)+s(1.,-1.)+s(-1.,-1.)))/12.*.85,1.);}`,{blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,transparent:true}),
   ket=QM(uK,`uniform sampler2D a,b;uniform float co,t,ti;float n(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){vec3 c=texture2D(a,v).rgb+texture2D(b,v).rgb*.34*co;
    c=mix(c,c*c*(3.-2.*min(c,1.)),.28*step(max(c.r,max(c.g,c.b)),1.));float mx=max(c.r,max(c.g,c.b));float mm=mx<.6?mx:.6+.4*(1.-exp(-(mx-.6)/.55));vec3 cg=c*(mm/max(mx,1e-4));c=mix(cg,vec3(mm),smoothstep(1.1,4.,mx)*.55);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.12);c=mix(c,c*vec3(.93,1.,1.08),(1.-smoothstep(0.,.4,l))*.6);
    vec2 q=(v-.5)*vec2(min(ti,1.),1.);c*=1.-dot(q,q)*.55;c+=(n(gl_FragCoord.xy+fract(t)*91.)-.5)*.009;gl_FragColor=vec4(c,1.);}`);
  let W=0,HH=0;
  function kho(w,h,k){[chinh,guong,...qs].forEach(x=>x?.dispose());const a=Math.round(w*k),b=Math.round(h*k);r.setPixelRatio(1);r.setSize(a,b,false);chinh=dich(a,b,{depthBuffer:true,samples:nho?2:4});guong=dich(Math.max(2,Math.round(a*(nho?.42:.5))),Math.max(2,Math.round(b*(nho?.42:.5))),{depthBuffer:true});qs=[];for(let i=1;i<7;i++)qs.push(dich(Math.max(2,a>>i),Math.max(2,b>>i)));U.kich.value.set(a,b);U.px.value=k;cam.aspect=uK.ti.value=w/h;U.phan.value=guong.texture}
  const co=()=>{W=innerWidth;HH=innerHeight;kho(W,HH,ti);thuc()};
  const RF=new T.Matrix4().makeScale(1,-1,1);
  function dung(){
    if(muc<1&&cam.position.y<14){cam2.projectionMatrix.copy(cam.projectionMatrix);cam2.projectionMatrixInverse.copy(cam.projectionMatrixInverse);cam2.matrixWorld.multiplyMatrices(RF,cam.matrixWorld);cam2.matrixWorldInverse.copy(cam2.matrixWorld).invert();U.mat.value.set(cam.position.x,-cam.position.y,cam.position.z);U.phan.value=null;r.setRenderTarget(guong);r.clear();r.render(S,cam2);U.mat.value.copy(cam.position);U.phan.value=guong.texture;U.coPhan.value=1}else U.coPhan.value=0;
    r.setRenderTarget(chinh);r.clear();r.render(S,cam);
    if(muc<2){let a=chinh;qs.forEach((q,i)=>{uH.a.value=a.texture;uH.h.value.set(.5/q.width,.5/q.height);uH.ng.value=i?0:.7;quet(xuong,q);a=q});for(let i=qs.length-1;i>0;i--){uL.a.value=qs[i].texture;uL.h.value.set(.5/qs[i].width,.5/qs[i].height);quet(len,qs[i-1],false)}}
    uK.a.value=chinh.texture;uK.b.value=qs[0].texture;uK.co.value=muc<2?1:0;quet(ket,null)}

  // ——— Máy quay ———
  const cq={x:.5,z:1.9,d:4,az:1,el:.12},dc={...cq};let bay=null,troi=1,lech=[0,0],lechD=[0,0];
  const doi=[];let doiT=1;
  function gio(k){doi.length=0;const g=GIO[k];for(const u of["dinh","giua","chan","dat","nuoc","nha","nangM"]){const a=U[u].value.clone(),b=C(g[u]);doi.push(k=>U[u].value.lerpColors(a,b,k))}for(const u of["sang","suong","may","sao","dia","anh"]){const a=U[u].value;doi.push(k=>{U[u].value=a+(g[u]-a)*k})}const h0=U.nang.value.clone(),h1=huong(...g.huong);doi.push(k=>U.nang.value.copy(h0).lerp(h1,k).normalize());doiT=0;if(em.matches){doi.forEach(f=>f(1));doiT=1}thuc()}
  function toi(o,giay=2.6){const a={...cq},b={...dc,...o};let da=b.az-a.az;da=((da+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;b.az=a.az+da;Object.assign(dc,b);if(em.matches||!giay){Object.assign(cq,b);bay=null}else{const x=Math.hypot(a.x-b.x,a.z-b.z);bay={a,b,u:0,giay,vong:Math.max(0,x*.55-Math.abs(a.d-b.d)*.3),len:Math.min(.22,x*.03)}}thuc()}
  let denD=0,denV=1;const v3=new T.Vector3();
  function chieu(x,z,y=0){v3.set(x,y,z).project(cam);return v3.z<1?[(v3.x+1)*W/2,(1-v3.y)*HH/2]:null}
  function datMay(){cam.position.set(cq.x+cq.d*Math.sin(cq.az)*Math.cos(cq.el),cq.d*Math.sin(cq.el)+.03,cq.z+cq.d*Math.cos(cq.az)*Math.cos(cq.el));cam.lookAt(cq.x,.03,cq.z);U.mat.value.copy(cam.position);U.tan.value=Math.min(1,Math.pow(7/cq.d,.8));cam.near=Math.max(.015,cq.d*.02)}
  let truoc=0,id=0,nghi=false,dem=0,moc=0,khi=null;
  function buocMot(dt){U.t.value+=em.matches?0:dt;if(em.matches&&!U.t.value)U.t.value=3;
    if(bay){bay.u=Math.min(1,bay.u+dt/bay.giay);const u=bay.u,e=u<.5?8*u**4:1-(-2*u+2)**4/2;for(const k in bay.b)cq[k]=bay.a[k]+(bay.b[k]-bay.a[k])*e;cq.d+=Math.sin(Math.PI*e)*bay.vong;cq.el+=Math.sin(Math.PI*e)*bay.len;if(u>=1)bay=null}
    else{const s=1-Math.exp(-dt*9);for(const k in cq)cq[k]+=(dc[k]-cq[k])*s;if(!em.matches&&troi){dc.az+=dt*.022*troi;cq.az+=dt*.022*troi}}
    if(doiT<1){doiT=Math.min(1,doiT+dt/1.8);const e=1-(1-doiT)**3;doi.forEach(f=>f(e))}
    if(F.visible){pT.value+=dt;if(pT.value>7)F.visible=false}if(cM)cT.value=Math.min(1,cT.value+dt*.9);
    const dl=denD-U.den.value;if(Math.abs(dl)>.001)U.den.value+=Math.sign(dl)*Math.min(Math.abs(dl),dt*denV);
    const s=em.matches?1:1-Math.exp(-dt*6);for(let i=0;i<N;i++){if(tre[i]>0){tre[i]-=dt;continue}fb[i*3]+=(bat[i]-fb[i*3])*s;fb[i*3+1]+=(chon[i]-fb[i*3+1])*s;fb[i*3+2]+=(cao[i]-fb[i*3+2])*s}aB.needsUpdate=true;
    for(const i of[0,1])lech[i]+=(lechD[i]-lech[i])*(em.matches?1:1-Math.exp(-dt*4))}
  function ve(now){id=0;const dt=Math.min(.05,(now-truoc)/1000||.016);truoc=now;buocMot(dt);
    datMay();cam.setViewOffset(W,HH,-lech[0],-lech[1],W,HH);cam.updateMatrixWorld();dung();khi&&khi();
    if(++dem===45){const ms=(now-moc)/45;if(ms>30&&!window.__giuNet){if(ti>1.01){ti=Math.max(1,ti*.75);co()}else if(muc<1)muc=1;else if(muc<2)muc=2;else if(ti>.7){ti=.7;co()}}dem=0;moc=now}
    if(!nghi&&!document.hidden)id=requestAnimationFrame(ve)}
  function thuc(){if(!id){truoc=moc=performance.now();dem=0;id=requestAnimationFrame(ve)}}
  document.addEventListener("visibilitychange",()=>{if(!document.hidden)thuc()});
  // Chụp cảnh hiện tại ra canvas 2D (cho ảnh chia sẻ)
  function chup(w,h,cao0=.3){kho(w,h,1);datMay();cam.setViewOffset(w,h,0,h*cao0*.5,w,h);cam.updateMatrixWorld();const m0=muc;muc=0;dung();muc=m0;const c=document.createElement("canvas");c.width=w;c.height=h;c.getContext("2d").drawImage(canvas,0,0);co();return c}

  // ——— Kéo, chụm, lăn chuột ———
  const ng3=new Map();let di=0;
  canvas.addEventListener("pointerdown",e=>{ng3.set(e.pointerId,[e.clientX,e.clientY]);di=0;try{canvas.setPointerCapture(e.pointerId)}catch{}});
  canvas.addEventListener("pointermove",e=>{const p=ng3.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];di+=Math.abs(dx)+Math.abs(dy);
    if(ng3.size===2){const q=[...ng3].find(x=>x[0]!==e.pointerId)[1],a=Math.hypot(p[0]-q[0],p[1]-q[1]),b=Math.hypot(e.clientX-q[0],e.clientY-q[1]);const g=Math.atan2(e.clientY-q[1],e.clientX-q[0])-Math.atan2(p[1]-q[1],p[0]-q[0]);if(b>10){dc.d*=a/b;dc.az-=Math.abs(g)<1?g:0}}
    else if(di>6){if(e.shiftKey||e.buttons===2){dc.az-=dx*.005;dc.el+=dy*.004}else{const s=cq.d*.0016*(700/Math.max(500,HH)),c=Math.cos(cq.az),n=Math.sin(cq.az);dc.x-=(dx*c+dy*n*1.5)*s;dc.z-=(-dx*n+dy*c*1.5)*s}}
    ng3.set(e.pointerId,[e.clientX,e.clientY]);if(di>6){bay=null;troi=0}gh();thuc()});
  const gh=()=>{dc.d=Math.min(38,Math.max(.7,dc.d));dc.el=Math.min(1.35,Math.max(.07,dc.el));dc.x=Math.min(15,Math.max(-15,dc.x));dc.z=Math.min(12,Math.max(-11,dc.z))};
  let cham=null;const nha2=e=>{const p=ng3.get(e.pointerId);ng3.delete(e.pointerId);if(p&&di<=6&&e.type==="pointerup"&&cham){let b=null;diem.forEach((d,i)=>{if(fb[i*3]<.4)return;const g=chieu(d.x,d.z),h=chieu(d.x,d.z,.05*cq.d);if(!g||!h)return;const kx=Math.abs(e.clientX-g[0]),ky=e.clientY<h[1]?h[1]-e.clientY:e.clientY>g[1]?e.clientY-g[1]:0,l=Math.hypot(kx,ky);if(l<30&&(!b||l<b[0]))b=[l,i]});if(b)cham(b[1])}};
  canvas.addEventListener("pointerup",nha2);canvas.addEventListener("pointercancel",nha2);canvas.addEventListener("contextmenu",e=>e.preventDefault());
  canvas.addEventListener("wheel",e=>{e.preventDefault();bay=null;dc.d*=Math.exp(e.deltaY*.0011);gh();thuc()},{passive:false});
  addEventListener("resize",co);co();canvas.addEventListener("webglcontextlost",e=>{e.preventDefault();nghi=true});canvas.addEventListener("webglcontextrestored",()=>location.reload());
  return{toi,gio,chieu,phoQuanh,cung,phao,chup,
    den(v,giay=1.6){denD=v;denV=1/giay;if(em.matches)U.den.value=v;thuc()},
    bat(f,lan){diem.forEach((d,i)=>{const v=f(d,i);if(v!==bat[i]&&lan&&!em.matches)tre[i]=Math.random()*lan;bat[i]=v});thuc()},
    chon(ds,k={}){chon.fill(0);cao.fill(1);ds.forEach((i,j)=>{chon[i]=j&&!k.deu?.35:1;if(k.cao)cao[i]=k.cao[j]});diem.forEach((d,i)=>{const c=C(k.mau&&ds.includes(i)?k.mau[ds.indexOf(i)]:d.mau);fm.set([c.r,c.g,c.b],i*3)});aM.needsUpdate=true;thuc()},
    lech(x,y){lechD=[x,y];thuc()},troi(v){troi=v},
    nha(p){nhaO.visible=!!p;if(p)nhaO.material.uniforms.chO.value.set(p[0],0,p[1]);thuc()},
    khiCham(f){cham=f},moiKhung(f){khi=f},nghi(v){nghi=v;if(!v)thuc()},dangBay:()=>!!bay,may:cq,thuc,
    MOC:[["Landmark 81",L8,.8],["Bitexco",BT,.47]],tua(g){for(let i=0;i<g*20;i++)buocMot(.05);dem=0},phaoT(v){pT.value=v;F.visible=v<7}};
}
