// Thành phố kiểu phim hoạt hình, dựng từ nhà và đường thật. Mỗi chấm, mỗi tag là một chỗ có thật.
import {Map as BanDo,addProtocol,Marker} from "../lib/maplibre-gl.mjs";
import {Protocol} from "../lib/pmtiles.mjs";
import {LOAI} from "./cauhinh.js";
import {anhTag} from "./tem.js";
import {lopMuc} from "./anime.js";
import {lopPho} from "./pho.js";
const goc=new URL("..",import.meta.url).href,giam=matchMedia("(prefers-reduced-motion:reduce)").matches;
const Z=(...a)=>["interpolate",["linear"],["zoom"],...a],MAU=["match",["get","l"],...Object.entries(LOAI).flatMap(([k,v])=>[k,v.mau]),"#fff"];
const FC=f=>({type:"FeatureCollection",features:f}),D=(x,y,p)=>({type:"Feature",geometry:{type:"Point",coordinates:[x,y]},properties:p});
const XA=[{type:"MultiPoint",coordinates:[[0,0]]}];
const lop=(id,l,o)=>({id,source:"n","source-layer":l,...o});
// Buổi sáng kiểu phim hoạt hình: mảng màu phẳng, nét viền do lớp "muc" kẻ sau
const DAT="#e6dcc8",TROI="#5ab6ff";
const kieu=()=>({version:8,glyphs:goc+"font/{fontstack}/{range}.pbf",
  light:{anchor:"map",color:"#fff3da",intensity:.27,position:[1.3,215,42]},
  sky:{"sky-color":TROI,"horizon-color":TROI,"fog-color":"#bfe9ff","sky-horizon-blend":0,"horizon-fog-blend":.35,"fog-ground-blend":.72,"atmosphere-blend":0},
  sources:{n:{type:"vector",url:"pmtiles://"+goc+"map/hcm.pmtiles",attribution:"© OpenStreetMap"},
    xa:{type:"raster",url:"pmtiles://"+goc+"map/xa.pmtiles",tileSize:512},
    den:{type:"geojson",data:FC([])},loai:{type:"geojson",data:FC([])},di:{type:"geojson",data:FC([])},chon:{type:"geojson",data:FC([])},noi:{type:"geojson",data:FC([])}},
  layers:[
    {id:"nen",type:"background",paint:{"background-color":DAT}},
    lop("dat","earth",{type:"fill",paint:{"fill-color":DAT}}),
    lop("khu","landuse",{type:"fill",minzoom:13,filter:["in",["get","kind"],["literal",["school","kindergarten","university","college","hospital","commercial","industrial","pedestrian","railway","military","platform","pier"]]],paint:{"fill-color":["match",["get","kind"],["school","kindergarten","university","college"],"#ecd9b4",["hospital"],"#eed7d0",["pedestrian","platform","pier"],"#efe9dd","#d9d6d2"]}}),
    lop("xanh","landuse",{type:"fill",filter:["in",["get","kind"],["literal",["park","forest","wood","grass","grassland","golf_course","garden","nature_reserve","zoo","cemetery","farmland","meadow","scrub","village_green"]]],paint:{"fill-color":["match",["get","kind"],["forest","wood","nature_reserve","scrub"],"#68a957",["farmland","meadow","grassland"],"#a5c96b","#86c65a"]}}),
    lop("san","landuse",{type:"fill",minzoom:14,filter:["in",["get","kind"],["literal",["pitch","playground"]]],paint:{"fill-color":"#5fae78"}}),
    lop("nuoc","water",{type:"fill",filter:["==",["geometry-type"],"Polygon"],paint:{"fill-color":["match",["get","kind"],["swimming_pool","fountain"],"#4fc6ea","#3593cf"]}}),
    lop("rach","water",{type:"line",filter:["==",["geometry-type"],"LineString"],minzoom:12,paint:{"line-color":"#3593cf","line-width":Z(12,.6,16,4)}}),
    lop("lat","roads",{type:"line",minzoom:14,filter:["==",["get","kind"],"path"],paint:{"line-color":"#f3ead6","line-width":Z(14,.5,17,4)}}),
    // ảnh toàn cảnh mái nhà, in sẵn từ chính dữ liệu nhà: luôn có phố ngay cả khi ở xa hoặc nhà 3D chưa kịp dựng
    {id:"xa",type:"raster",source:"xa",minzoom:10.4,paint:{"raster-opacity":Z(10.4,0,11.4,1,15,1,16.2,0),"raster-saturation":.38,"raster-contrast":.16,"raster-fade-duration":350}},
    lop("ngovien","roads",{type:"line",minzoom:14.2,filter:["==",["get","kind"],"minor_road"],layout:{"line-cap":"round"},paint:{"line-color":"#f2ead8","line-opacity":Z(14.2,0,14.8,1),"line-width":Z(14,2,17,15)}}),
    lop("ngo","roads",{type:"line",minzoom:12.5,filter:["==",["get","kind"],"minor_road"],layout:{"line-cap":"round"},paint:{"line-color":"#a9abb4","line-opacity":Z(12.5,.3,15,1),"line-width":Z(13,.6,15,2.4,17,10)}}),
    lop("quang","roads",{type:"line",filter:["in",["get","kind"],["literal",["major_road","highway"]]],layout:{"line-cap":"round","line-join":"round"},paint:{"line-color":"#f6eedc","line-width":Z(9,1,12,3.4,14,8.4,17,34)}}),
    lop("duong","roads",{type:"line",filter:["in",["get","kind"],["literal",["major_road","highway"]]],layout:{"line-cap":"round","line-join":"round"},paint:{"line-color":["match",["get","kind"],"highway","#e9a552","#7f8394"],"line-width":Z(9,.4,12,1.6,14,5.2,17,24)}}),
    lop("ray","roads",{type:"line",minzoom:13,filter:["all",["==",["get","kind"],"rail"],["in",["get","kind_detail"],["literal",["rail","light_rail","narrow_gauge"]]],["!",["has","is_tunnel"]]],paint:{"line-color":"#5d5560","line-width":Z(13,.8,17,5),"line-dasharray":[1,.7]}}),
    lop("vach","roads",{type:"line",minzoom:14.6,filter:["in",["get","kind"],["literal",["major_road","highway"]]],paint:{"line-color":"#f4f1e6","line-width":Z(14.6,.5,17,1.5),"line-dasharray":[7,8]}}),
    {id:"den",type:"circle",source:"den",paint:{"circle-color":["case",["==",["get","co"],1],MAU,"#fff"],"circle-radius":Z(9,["case",["==",["get","co"],1],1.6,.7],12,["case",["==",["get","co"],1],3.2,1.3],15,["case",["==",["get","co"],1],6,3.2]),"circle-stroke-color":"#17142a","circle-stroke-width":Z(10,.4,13,1.2,15,2),"circle-opacity":Z(15.5,["get","co"],16.4,1),"circle-stroke-opacity":Z(15.5,["get","co"],16.4,1)}},
    {id:"dicham",type:"circle",source:"di",paint:{"circle-color":"#ffd21f","circle-radius":Z(9,3,15,8),"circle-stroke-color":"#17142a","circle-stroke-width":2.5}},
    lop("tenduong","roads",{type:"symbol",minzoom:16,filter:["in",["get","kind"],["literal",["major_road","highway"]]],layout:{"symbol-placement":"line","text-field":["get","name"],"text-font":["noto"],"text-size":12.5,"text-pitch-alignment":"viewport","symbol-spacing":420},paint:{"text-color":"#17142a","text-halo-color":"#fff8e6","text-halo-width":2}}),
    lop("tenkhu","places",{type:"symbol",minzoom:10,maxzoom:14.5,filter:["all",["in",["get","kind"],["literal",["neighbourhood","macrohood"]]],["!",["in","Khu ph",["get","name"]]],["!",["in","Ấp ",["get","name"]]]],layout:{"text-field":["get","name"],"text-font":["noto"],"text-size":Z(10,10,14,13),"text-max-width":7},paint:{"text-color":"#17142a","text-halo-color":"#ffffffe6","text-halo-width":1.8}}),
    {id:"noivien",type:"line",source:"noi",layout:{"line-cap":"round"},paint:{"line-color":"#17142a","line-width":11}},
    {id:"noi",type:"line",source:"noi",paint:{"line-color":"#ffd21f","line-width":5,"line-dasharray":[2.2,1.3]}},
    {id:"noichu",type:"symbol",source:"noi",layout:{"symbol-placement":"line-center","text-field":["get","t"],"text-font":["noto"],"text-size":17,"text-offset":[0,-1.1],"text-pitch-alignment":"viewport","text-rotation-alignment":"viewport","text-allow-overlap":true},paint:{"text-color":"#17142a","text-halo-color":"#ffd21f","text-halo-width":5}},
    // bảng giá nằm trên tên nên được xếp chỗ trước; chỗ chưa có giá thì phóng gần mới hiện tên
    {id:"ten",type:"symbol",source:"loai",minzoom:13.6,layout:{"text-field":["step",["zoom"],["case",["has","p"],["get","t"],""],15.9,["get","t"]],"text-font":["noto"],"text-size":11.5,"text-offset":[0,.9],"text-anchor":"top","text-max-width":9,"text-optional":true,"symbol-sort-key":["get","s"]},paint:{"text-color":"#17142a","text-halo-color":"#fff","text-halo-width":2}},
    {id:"gia",type:"symbol",source:"loai",minzoom:10.2,filter:["has","p"],layout:{"icon-image":["concat","tag|",["get","l"],"|",["get","p"]],"icon-size":Z(10.2,.66,13,.82,15.5,1),"icon-anchor":"bottom","icon-offset":[0,-4],"symbol-sort-key":["get","s"],"icon-padding":1}},
    {id:"chonvong",type:"circle",source:"chon",paint:{"circle-color":"#ffd21f","circle-radius":Z(9,7,15,13),"circle-stroke-color":"#17142a","circle-stroke-width":3}},
  ]});
export function taoBanDo(el,{chamCho,sanSang,dongMay}){
  addProtocol("pmtiles",new Protocol().tile);
  const m=new BanDo({container:el,style:kieu(),center:[106.7062,10.777],zoom:14.6,pitch:62,bearing:-52,minZoom:9.4,maxZoom:17.8,maxPitch:64,maxBounds:[[106.3,10.5],[107.1,11.05]],attributionControl:false,dragRotate:true,fadeDuration:200,pixelRatio:Math.min(devicePixelRatio,2),canvasContextAttributes:{antialias:true},localIdeographFontFamily:"sans-serif"});
  let troi=null,le={top:60,bottom:0,left:0,right:0},diem=[],loai=null;
  const pho=lopPho(m,goc+"map/nha.pmtiles"),nha=c=>pho.chon(c); // tòa nhà ở chỗ đang xem đổi sang vàng
  let daDi=[],dangXem=null;
  const muc=lopMuc(m,[0x5a/255,0xb6/255,1]);muc.S.nhe=()=>pho.S.muc<.2; // máy rất yếu: bỏ vân đất, bóng mây, bóng đổ
  m.setMissingStyleImageResolver(async id=>{const[t,l,p]=id.split("|");if(t==="tag"&&!m.hasImage(id))m.addImage(id,anhTag(l,p).data,{pixelRatio:2})});
  m.on("load",async()=>{await document.fonts.load("700 20px C","0đ").catch(()=>{});m.addLayer(pho.lop,"den");m.addLayer(muc.lop,"den");sanSang?.()});
  m.on("error",e=>{if(/webgl/i.test(e.error?.message||""))dongMay?.()});
  const dung=()=>{if(troi){cancelAnimationFrame(troi);troi=null}};
  ["mousedown","touchstart","wheel"].forEach(t=>m.on(t,dung));
  const bam=p=>{const r=22,f=m.queryRenderedFeatures([[p.x-r,p.y-r],[p.x+r,p.y+r]],{layers:["den","gia","dicham"]});if(!f.length)return;
    const ga=f.map(a=>{const q=m.project(a.geometry.coordinates);return[Math.hypot(q.x-p.x,q.y-p.y)-(a.properties.co?6:0),a]}).sort((a,b)=>a[0]-b[0])[0][1];chamCho(ga.properties)};m.on("click",e=>bam(e.point));
  let reHen=0,reO=null;const re=()=>{reHen=0;const f=reO&&!m.isMoving()?m.queryRenderedFeatures(reO,{layers:["den","gia"]}):[],g=f.find(x=>x.layer.id==="gia")||f[0];m.getCanvas().style.cursor=g?"pointer":"";api.re?.(g?{...g.properties,cham:g.layer.id==="den"}:null)};
  m.on("mousemove",e=>{reO=e.point;reHen||=requestAnimationFrame(re)});m.on("mouseout",()=>{reO=null;api.re?.(null)});
  // xe chạy, nước gợn, mây trôi: 30 khung mỗi giây, nghỉ sau 25 giây không ai chạm để đỡ tốn pin; máy không theo kịp thì tắt hẳn
  let cuoi=performance.now(),ve=0,cham=0,song=true;const nhip=t=>{requestAnimationFrame(nhip);if(giam||!song||cham>20||document.hidden||pho.S.khoa||pho.S.hong||pho.S.tat||pho.S.muc<.5||t-cuoi>25e3||m.getZoom()<14.3||m.isMoving()||t-ve<30)return;if(t-ve<2000)cham=Math.max(0,cham+(t-ve>75?1:-.5));ve=t;m.triggerRepaint()};requestAnimationFrame(nhip);
  ["move","touchstart","mousemove"].forEach(t=>m.on(t,()=>{cuoi=performance.now()}));
  let khungF=null,khungH=0;const baoKhung=()=>{if(khungF){clearTimeout(khungH);khungH=setTimeout(()=>khungF?.(),120)}};m.on("moveend",baoKhung);
  const api={m,pho,trongKhung(f){khungF=f;if(f&&!m.isMoving())baoKhung()},song(v){song=v;if(v)cuoi=performance.now()},
    le(v){le={...le,...v}},
    den(ds){diem=ds;m.getSource("den").setData(FC(ds.map(d=>D(d.x,d.y,d))))},
    cham(x,y){const r=m.getCanvas().getBoundingClientRect();bam({x:x-r.x,y:y-r.y})},
    hon(ds,nhan){m.getSource("loai").setData(FC(ds.map((c,i)=>D(c.x,c.y,{id:c.id,t:c.t,l:c.l,s:i%7,p:nhan(c)}))));m.setLayoutProperty("ten","visibility","none")}, // vé đủ loại cho trang chủ
    // Chỉ hiện chấm của loại đang xem
    loai(l,ds,nhanGia){loai=l;m.setLayoutProperty("ten","visibility","visible");m.setLayoutProperty("den","visibility",l?"visible":"none");if(l)m.setFilter("den",["==",["get","l"],l]);
      m.getSource("loai").setData(FC(l?ds.map(c=>D(c.x,c.y,{id:c.id,t:c.t,l,s:nhanGia(c)?c._s||0:1e9,...(nhanGia(c)?{p:nhanGia(c)}:{})})):[]))},
    // đường nối hai chỗ đang so, kèm khoảng cách
    noi(a,b,t){m.getSource("noi").setData(FC(a?[{type:"Feature",geometry:{type:"LineString",coordinates:[[a.x,a.y],[b.x,b.y]]},properties:{t}}]:[]))},
    chi(ids){const f=ids?["in",["get","id"],["literal",ids]]:null;m.setFilter("ten",f);m.setFilter("gia",f?["all",["has","p"],f]:["has","p"])},
    chon(c){dangXem=c?[c.x,c.y]:null;m.getSource("chon").setData(FC(c?[D(c.x,c.y,{})]:[]));nha(dangXem)},
    di(ds){daDi=ds.map(c=>[c.x,c.y]);m.getSource("di").setData(FC(ds.map(c=>D(c.x,c.y,{id:c.id,l:c.l}))));muc.S.cham=ds.map(c=>({x:c.x,y:c.y}));m.triggerRepaint()},
    trang(v){muc.S.dich=v?1:0;if(giam)muc.S.trang=muc.S.dich;m.triggerRepaint()},
    bay(o,t=1300){dung();muc.S.chan=o.chan||0;const k={padding:le,...o};giam?m.jumpTo(k):m.flyTo({...k,duration:t,essential:true,curve:1.25})},
    toi(c,o={}){this.bay({center:[c.x,c.y],zoom:16.6,pitch:58,bearing:-24,...o})},
    // nhân vật của người dùng, chạy xe tới chỗ đang xem
    nv(svg,v,noi,bam,lech=0){if(!v){this._n?.remove();this._n=null;return}const cu=this._n;if(!cu||cu.svg!==svg||cu.noi!==noi||cu.lech!==lech){const e=document.createElement("button");e.className="nv";e.setAttribute("aria-label",noi||"Nhân vật của bạn");e.innerHTML=(noi?`<span class="noi"></span>`:"")+`<span class="than1">${svg}</span>`;if(noi)e.firstChild.textContent=noi;e.onclick=x=>{x.stopPropagation();bam()};const g=cu?.getLngLat()||[v.x,v.y];cu?.remove();this._n=new Marker({element:e,anchor:"bottom",offset:[lech,8]}).setLngLat(g).addTo(m);Object.assign(this._n,{svg,noi,lech})}
      const k=this._n,a=k.getLngLat(),e=k.getElement(),t0=performance.now(),d=1500;if(giam||Math.hypot(a.lng-v.x,a.lat-v.y)<1e-6)return void k.setLngLat([v.x,v.y]);e.classList.add("chay");const lan=k.lan=(k.lan||0)+1;
      const b=()=>{if(k.lan!==lan)return;const q=Math.min(1,(performance.now()-t0)/d),u=q<.5?2*q*q:1-2*(1-q)**2;k.setLngLat([a.lng+(v.x-a.lng)*u,a.lat+(v.y-a.lat)*u]);if(q<1)requestAnimationFrame(b);else e.classList.remove("chay")};b()},
    // thành phố hóa trắng đen rồi màu loang ra từ chỗ vừa đi
    loang(c,giu){if(giam)return;const S=muc.S,moi={x:c.x,y:c.y,k:0};S.cham=[...S.cham.filter(q=>q.x!==c.x||q.y!==c.y),moi];S.trang=S.dich=1;const t0=performance.now();const b=()=>{const q=Math.min(1,(performance.now()-t0)/1500);moi.k=1.25*(1-(1-q)**3);m.triggerRepaint();if(q<1)requestAnimationFrame(b);else{moi.k=1;setTimeout(()=>{if(!giu())S.dich=0;m.triggerRepaint()},900)}};b()},
    vua(ds,{sat,...o}={}){dung();if(!ds.length)return;
      // sat: màn cả một loại có hàng trăm chỗ, mở sát vào nơi đông nhất cho thấy phố xá
      if(sat&&ds.length>12){const t=ds.reduce((s,p)=>[s[0]+p.x/ds.length,s[1]+p.y/ds.length],[0,0]),g=ds.reduce((a,p)=>Math.hypot(p.x-t[0],p.y-t[1])<Math.hypot(a.x-t[0],a.y-t[1])?p:a);return this.toi(g,{zoom:15,pitch:56,...o})}
      if(ds.length===1)return this.toi(ds[0],{zoom:14.4});let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const p of ds){a=Math.min(a,p.x);b=Math.min(b,p.y);c=Math.max(c,p.x);d=Math.max(d,p.y)}
      // tự tính độ phóng: fitBounds cộng dồn lề với lần trước nên lệch khi tấm dưới cao
      const h=m.getContainer(),W=Math.max(90,h.clientWidth-le.left-le.right-70),H=Math.max(90,h.clientHeight-le.top-le.bottom-60),dx=(c-a)/360||1e-6,dy=(d-b)/360/Math.cos(b*Math.PI/180)||1e-6;
      this.bay({center:[(a+c)/2,(b+d)/2],zoom:Math.max(9.6,Math.min(15.4,Math.log2(Math.min(W/dx,H/dy)/512))),pitch:38,bearing:0,...o})},
    troi(){dung();if(giam)return;let t0=performance.now();const b=()=>{const t=performance.now();if(!document.hidden)m.setBearing(m.getBearing()+(t-t0)*.0011);t0=t;troi=requestAnimationFrame(b)};troi=requestAnimationFrame(b)},
    dung,
    nhip(c){ // chữ bật lên khi đánh dấu đã đi
      if(giam)return;const e=document.createElement("i");e.className="nhip";e.innerHTML="<b>Tới nơi!</b>";const k=new Marker({element:e}).setLngLat([c.x,c.y]).addTo(m);setTimeout(()=>k.remove(),1500)},
    toiDay(v){const e=document.createElement("i");e.className="toi";this._t?.remove();this._t=new Marker({element:e}).setLngLat([v.x,v.y]).addTo(m)},
  };return api;
}
