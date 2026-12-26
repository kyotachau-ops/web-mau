// Đòn tạ 3D. Mỗi bánh là một mệnh giá, làm tròn đến 100.000đ.
import * as T from "three";
import {RoomEnvironment} from "./lib/RoomEnvironment.js";
const DIA=[[5e6,0xd3202d,1.32,.25,"5 TRIỆU","#fff"],[2e6,0x1b5fd6,1.2,.22,"2 TRIỆU","#fff"],[1e6,0xf4f4ef,1.04,.19,"1 TRIỆU","#14222e"],[5e5,0x179a55,.86,.17,"500K","#fff"],[1e5,0x1b2126,.64,.14,"100K","#fff"]];
const em=matchMedia("(prefers-reduced-motion:reduce)"), LON=.17, SAN=-1.72;
export function tach(tien){let con=Math.max(1,Math.round(tien/1e5))*1e5;const a=[];if(!tien)return a;DIA.forEach((d,i)=>{while(con>=d[0]){a.push(i);con-=d[0]}});return a}

export function taoSan(canvas,khung){
  const r=new T.WebGLRenderer({canvas,antialias:true,alpha:true});
  r.setPixelRatio(Math.min(devicePixelRatio,2));r.toneMapping=T.NeutralToneMapping;r.toneMappingExposure=1.05;
  r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
  const S=new T.Scene(),cam=new T.PerspectiveCamera(26,1,.1,80);
  const pm=new T.PMREMGenerator(r);S.environment=pm.fromScene(new RoomEnvironment(),.03).texture;S.environmentIntensity=.55;
  const den=new T.DirectionalLight(0xffffff,2.6);den.position.set(3.5,7,4.5);den.castShadow=true;den.shadow.mapSize.set(1024,1024);den.shadow.radius=7;den.shadow.bias=-.0006;den.shadow.normalBias=.02;
  Object.assign(den.shadow.camera,{left:-6,right:7,top:6,bottom:-5,near:1,far:20});S.add(den);
  const vien=new T.DirectionalLight(0xffffff,1.3);vien.position.set(-4,3,-5);S.add(vien);
  const san=new T.Mesh(new T.PlaneGeometry(60,40),new T.ShadowMaterial({opacity:.3}));san.rotation.x=-Math.PI/2;san.position.y=SAN;san.receiveShadow=true;S.add(san);

  const thep=new T.MeshStandardMaterial({color:0xcfd6da,metalness:1,roughness:.24});
  // vân nhám trên cán
  const nh=document.createElement("canvas");nh.width=nh.height=64;const n2=nh.getContext("2d");n2.fillStyle="#888";n2.fillRect(0,0,64,64);n2.strokeStyle="#111";n2.lineWidth=5;for(let i=-64;i<128;i+=16){n2.beginPath();n2.moveTo(i,0);n2.lineTo(i+64,64);n2.moveTo(i+64,0);n2.lineTo(i,64);n2.stroke()}
  const nt=new T.CanvasTexture(nh);nt.wrapS=nt.wrapT=T.RepeatWrapping;nt.repeat.set(6,60);nt.anisotropy=8;
  const can=new T.MeshStandardMaterial({color:0xaab3b8,metalness:1,roughness:.42,bumpMap:nt,bumpScale:1.2});
  const tru=(ra,l,m,x)=>{const o=new T.Mesh(new T.CylinderGeometry(ra,ra,l,48),m);o.rotation.z=Math.PI/2;o.position.x=x;o.castShadow=true;return o};

  function matChu(chu,mau,R){
    const c=document.createElement("canvas");c.width=c.height=1024;const g=c.getContext("2d");g.translate(512,512);g.fillStyle=mau;g.textAlign="center";g.textBaseline="middle";
    const k=512/R,rc=(R*.87+.3)/2*k+4,co=Math.min(190,(R*.87-.3)*k*.86);g.font=`700 ${co}px BC,sans-serif`;
    [0,Math.PI].forEach(goc=>{const w=[...chu].map(x=>g.measureText(x).width+co*.05),t=w.reduce((a,b)=>a+b,0);let a=goc-t/2/rc;[...chu].forEach((x,i)=>{a+=w[i]/2/rc;g.save();g.rotate(a);g.fillText(x,0,-rc);g.restore();a+=w[i]/2/rc})});
    const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
  const kho=DIA.map(([,mau,R,d,chu,mc])=>{
    const h=d/2,l=.03,p=[[.12,-h],[.29,-h],[.31,-h+l],[R*.86,-h+l],[R*.89,-h],[R-.05,-h],[R-.015,-h+.015],[R,-h+.05],[R,h-.05],[R-.015,h-.015],[R-.05,h],[R*.89,h],[R*.86,h-l],[.31,h-l],[.29,h],[.12,h]].map(a=>new T.Vector2(...a));
    const geo=new T.LatheGeometry(p,96);geo.rotateZ(-Math.PI/2);const g2=geo.toNonIndexed();
    const chuG=new T.RingGeometry(.31,R*.87,96);chuG.rotateY(Math.PI/2);
    const tam=new T.CylinderGeometry(.27,.27,d+.012,48);tam.rotateZ(Math.PI/2);
    return{R,d,geo:lamCanh(g2),chuG,tam,mat:new T.MeshPhysicalMaterial({color:mau,roughness:.42,clearcoat:.35,clearcoatRoughness:.35}),chuM:new T.MeshStandardMaterial({map:matChu(chu,mc,R*.87),transparent:true,roughness:.5,polygonOffset:true,polygonOffsetFactor:-2})}});
  // pháp tuyến phẳng theo từng dải để cạnh sắc, vẫn tròn theo vòng
  function lamCanh(g){g.computeVertexNormals();const P=g.attributes.position,N=g.attributes.normal;for(let i=0;i<P.count;i+=3){let nx=0,nr=0;const a=[];for(let j=0;j<3;j++){const y=P.getY(i+j),z=P.getZ(i+j),q=Math.hypot(y,z)||1;a.push([y/q,z/q]);nx+=N.getX(i+j)/3}
    const my=(a[0][0]+a[1][0]+a[2][0])/3,mz=(a[0][1]+a[1][1]+a[2][1])/3;nr=(N.getY(i)*my+N.getZ(i)*mz)/Math.hypot(my,mz);const s=Math.hypot(nx,nr)||1;for(let j=0;j<3;j++)N.setXYZ(i+j,nx/s,a[j][0]*nr/s,a[j][1]*nr/s)}return g}
  function banh(i){const k=kho[i],g=new T.Group(),a=new T.Mesh(k.geo,k.mat);a.castShadow=a.receiveShadow=true;const b=new T.Mesh(k.chuG,k.chuM);b.position.x=k.d/2-.026;b.receiveShadow=true;const c=new T.Mesh(k.tam,thep);c.receiveShadow=true;g.add(a,b,c);return g}

  let rung=0;
  class Don{
    constructor(){this.g=new T.Group();S.add(this.g);this.g.add(tru(.1,40,can,-20),tru(.2,.16,thep,-.08),tru(.125,3.7,thep,1.85),tru(.14,.05,thep,3.7));this.b=[];this.roi=[];this.rong=0;this.y=0;this.yDich=0;this.gx=0;this.vx=0;this.tai=0}
    dat(tien){
      const moi=tach(tien),cu=this.b;let k=0;while(k<cu.length&&k<moi.length&&cu[k].i===moi[k])k++;
      cu.splice(k).reverse().forEach((p,j)=>{p.cho=j*.045;p.vx=5;p.vy=0;p.t=0;this.roi.push(p);if(em.matches){this.g.remove(p.g)}});if(em.matches)this.roi=[];
      const treo=this.roi.length?.32:.05;let x=cu.reduce((s,p)=>s+kho[p.i].d+.012,.01);
      const nhanh=Math.min(.11,.75/Math.max(1,moi.length-k));
      for(let j=k;j<moi.length;j++){const i=moi[j],d=kho[i].d,g=banh(i);const p={i,g,x:x+d/2,cho:treo+(j-k)*nhanh,t:0,xong:em.matches};x+=d+.012;g.position.x=p.xong?p.x:9;g.rotation.x=(Math.random()-.5)*.5;p.quay=1.5+Math.random();p.goc=g.rotation.x;g.visible=p.xong;this.g.add(g);this.b.push(p)}
      this.rong=x;this.tai=tien;thuc()}
    buoc(dt){
      for(const p of this.b)if(!p.xong){p.cho-=dt;if(p.cho>0)continue;p.g.visible=true;p.t+=dt;const u=Math.min(1,p.t/.34),e=u*u*(1.6-.6*u);p.g.position.x=9+(p.x-9)*e;p.g.rotation.x=p.goc+p.quay*(1-e)*3;if(u>=1){p.xong=true;p.g.position.x=p.x;const n=kho[p.i].R;this.vx-=.22*n*n;rung=Math.min(.09,rung+.016*n*n);if(this.khiCham)this.khiCham()}}
      this.roi=this.roi.filter(p=>{p.cho-=dt;if(p.cho>0)return true;const q=p.g.position,R=kho[p.i].R;p.t+=dt;q.x+=p.vx*dt;p.vx+=4*dt;if(q.x>3.75){p.vy-=20*dt;q.y+=p.vy*dt;p.g.rotation.z-=dt*.7;if(q.y+this.y<SAN+R&&p.vy<0){q.y=SAN+R-this.y;p.vy*=-.38;rung=Math.min(.06,rung+.012*R)}p.g.rotation.x+=dt*3;q.z+=dt*1.1}if(p.t>1.5){this.g.remove(p.g);return false}return true});
      const muc=-Math.min(.075,this.tai/4e8);this.vx+=((muc-this.gx)*150-this.vx*9)*dt;this.gx+=this.vx*dt;this.g.rotation.z=this.gx;
      this.y+=(this.yDich-this.y)*(1-Math.exp(-dt*7));this.g.position.y=this.y;
      return this.roi.length>0||this.b.some(p=>!p.xong)||Math.abs(this.vx)>.002||Math.abs(this.yDich-this.y)>.004}
    bay(){this.g.visible=false}hien(){this.g.visible=true}
  }
  const cot={d:14,x:1,ox:0,oy:0,m:false},ch={x:0,y:0,tx:0,ty:0};let hai=false,donA,W=0,H=0,giuRong=.7;
  function doCo(){W=innerWidth;H=innerHeight;r.setSize(W,H,false);cam.aspect=W/H;thuc()}
  addEventListener("resize",doCo);
  addEventListener("pointermove",e=>{if(e.pointerType!=="mouse")return;ch.tx=(e.clientX/W-.5);ch.ty=(e.clientY/H-.5);thuc()});
  const AZ=.8,EL=.2,look=new T.Vector3();
  function ngam(dt){
    const k=khung.getBoundingClientRect(),f=2*Math.tan(cam.fov*Math.PI/360),ro=giuRong=donA.roi.some(p=>p.g.position.x<3.7)?Math.max(giuRong,donA.rong):Math.max(.7,donA.rong,hai&&donB?donB.rong:0);
    const canW=(ro+1.5)*Math.cos(AZ)+2.75*Math.sin(AZ),canH=hai?5.6:3.35,kw=Math.max(120,k.width),kh=Math.max(120,k.height);
    const d=Math.max(canH*H/kh/f,canW*H/kw/f)+1.1,x=ro*.5-.15,ox=W/2-(k.left+k.width/2),oy=H/2-(k.top+k.height/2)+(hai&&W>=860?H*.07:0);
    const s=cot.m&&!em.matches?1-Math.exp(-dt*5):1;cot.m=true;let lech=0;for(const[a,b]of[["d",d],["x",x],["ox",ox],["oy",oy]]){lech=Math.max(lech,Math.abs(b-cot[a])*(a[0]==="o"?.05:1));cot[a]+=(b-cot[a])*s}
    ch.x+=(ch.tx-ch.x)*(1-Math.exp(-dt*6));ch.y+=(ch.ty-ch.y)*(1-Math.exp(-dt*6));
    const tr=em.matches?0:now*.00055,az=AZ+ch.x*.35+Math.sin(tr)*.1,el=EL+ch.y*.12+Math.sin(tr*.7)*.035;rung*=Math.exp(-dt*9);const ry=em.matches?0:Math.sin(now*.09)*rung;
    look.set(cot.x,(hai?.0:-.12)+ry,0);cam.position.set(cot.x+cot.d*Math.sin(az)*Math.cos(el),look.y+cot.d*Math.sin(el),cot.d*Math.cos(az)*Math.cos(el));cam.lookAt(look);
    cam.setViewOffset(W,H,cot.ox,cot.oy,W,H);cam.updateProjectionMatrix();
    return lech>.01||rung>.001||Math.abs(ch.tx-ch.x)>.002||Math.abs(ch.ty-ch.y)>.002}
  let now=0,truoc=0,id=0,yen=0,donB=null,nghi=false,dem=0,moc=0;r.shadowMap.autoUpdate=false;
  function khungHinh(t){now=t;const dt=Math.min(.04,(t-truoc)/1000||.016);truoc=t;let a=donA.buoc(dt);if(donB)a=donB.buoc(dt)||a;a=ngam(dt)||a;r.shadowMap.needsUpdate=yen<3;r.render(S,cam);yen=a?0:yen+1;
    if(++dem===45){if((t-moc)/45>30&&r.getPixelRatio()>1){r.setPixelRatio(Math.max(1,r.getPixelRatio()*.7));doCo()}dem=0;moc=t}
    id=yen<12||(!em.matches&&!nghi)?requestAnimationFrame(khungHinh):0}
  function thuc(){yen=0;if(!id&&donA){truoc=moc=performance.now();dem=0;id=requestAnimationFrame(khungHinh)}}
  donA=new Don();doCo();
  return{don:donA,thuc,nghi(v){nghi=v;if(!v)thuc()},so(tien){if(tien==null){hai=false;donA.yDich=0;if(donB)donB.bay()}else{if(!donB){donB=new Don()}donB.hien();donB.y=donB.yDich=1.42;donB.dat(tien);hai=true;donA.yDich=-1.1;}san.position.y=SAN+(hai?-1:0);thuc()},ban(){return donA.roi.length+donA.b.filter(p=>!p.xong).length}};
}
