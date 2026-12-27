// Thành phố ban đêm. Mỗi đốm sáng là một chỗ có thật; chỗ đã đi thì nhà quanh đó bật đèn vàng.
import {Map as BanDo,addProtocol,Marker} from "../lib/maplibre-gl.mjs";
import {Protocol} from "../lib/pmtiles.mjs";
import {LOAI} from "./cauhinh.js";
const goc=new URL("..",import.meta.url).href,giam=matchMedia("(prefers-reduced-motion:reduce)").matches;
const Z=(...a)=>["interpolate",["linear"],["zoom"],...a],MAU=["match",["get","l"],...Object.entries(LOAI).flatMap(([k,v])=>[k,v.mau]),"#fff"];
const FC=f=>({type:"FeatureCollection",features:f}),D=(x,y,p)=>({type:"Feature",geometry:{type:"Point",coordinates:[x,y]},properties:p});
const XA=[{type:"MultiPoint",coordinates:[[0,0]]}];
const lop=(id,l,o)=>({id,source:"n","source-layer":l,...o});
const kieu=()=>({version:8,glyphs:goc+"font/{fontstack}/{range}.pbf",
  light:{anchor:"map",color:"#ffc9a0",intensity:.42,position:[1.4,250,62]},
  sky:{"sky-color":"#1a1f5c","horizon-color":"#ff9a63","fog-color":"#5b3f86","sky-horizon-blend":.75,"horizon-fog-blend":.62,"fog-ground-blend":.55,"atmosphere-blend":0},
  sources:{n:{type:"vector",url:"pmtiles://"+goc+"map/hcm.pmtiles",attribution:"© OpenStreetMap"},
    den:{type:"geojson",data:FC([])},loai:{type:"geojson",data:FC([])},di:{type:"geojson",data:FC([])},chon:{type:"geojson",data:FC([])}},
  layers:[
    {id:"nen",type:"background",paint:{"background-color":"#141a4a"}},
    lop("dat","earth",{type:"fill",paint:{"fill-color":"#161d50"}}),
    lop("xanh","landuse",{type:"fill",filter:["in",["get","kind"],["literal",["park","forest","wood","grass","golf_course","garden","nature_reserve","zoo","cemetery"]]],paint:{"fill-color":"#17394f","fill-opacity":.75}}),
    lop("nuoc","water",{type:"fill",filter:["==",["geometry-type"],"Polygon"],paint:{"fill-color":Z(10,"#3d4fa3",15,"#33479a")}}),
    lop("rach","water",{type:"line",filter:["==",["geometry-type"],"LineString"],minzoom:12,paint:{"line-color":"#33479a","line-width":Z(12,.6,16,4)}}),
    lop("ngo","roads",{type:"line",minzoom:12.5,filter:["==",["get","kind"],"minor_road"],paint:{"line-color":"#3b4a96","line-opacity":Z(12.5,.25,15,.8),"line-width":Z(13,.5,17,7)}}),
    lop("quang","roads",{type:"line",filter:["in",["get","kind"],["literal",["major_road","highway"]]],layout:{"line-cap":"round"},paint:{"line-color":"#ff9d4d","line-blur":Z(10,3,15,14),"line-width":Z(10,3,13,10,16,26),"line-opacity":Z(9,.16,13,.26,16,.3)}}),
    lop("duong","roads",{type:"line",filter:["in",["get","kind"],["literal",["major_road","highway"]]],layout:{"line-cap":"round","line-join":"round"},paint:{"line-color":["match",["get","kind"],"highway","#ffd59a","#f0a866"],"line-width":Z(9,.4,12,1,14,2,17,9),"line-opacity":Z(9,.45,13,.75)}}),
    {id:"dentoa",type:"circle",source:"den",paint:{"circle-color":MAU,"circle-radius":Z(9,2.5,12,7,15,20),"circle-blur":1,"circle-opacity":["case",["==",["get","co"],1],.6,.3],"circle-pitch-alignment":"map"}},
    lop("nha","buildings",{type:"fill-extrusion",minzoom:12.6,filter:["==",["get","kind"],"building"],paint:{"fill-extrusion-color":["interpolate",["linear"],["coalesce",["get","height"],6],0,"#2a3578",30,"#3c4ea0",120,"#6573c9",300,"#9aa0ea"],"fill-extrusion-height":Z(12.6,0,13.4,["*",1.15,["coalesce",["get","height"],7]]),"fill-extrusion-base":["coalesce",["get","min_height"],0],"fill-extrusion-opacity":.92,"fill-extrusion-vertical-gradient":true}}),
    {id:"den",type:"circle",source:"den",paint:{"circle-color":["case",["==",["get","co"],1],"#fff2d2",MAU],"circle-radius":Z(9,.7,12,1.5,15,4),"circle-opacity":["case",["==",["get","co"],1],1,.75]}},
    {id:"ditoa",type:"circle",source:"di",paint:{"circle-color":"#ffc61a","circle-radius":Z(9,14,13,46,16,150),"circle-blur":1,"circle-opacity":.6}},
    {id:"dicham",type:"circle",source:"di",paint:{"circle-color":"#ffe9a6","circle-radius":Z(9,3,15,7),"circle-stroke-color":"#ffc61a","circle-stroke-width":2}},
    lop("tenduong","roads",{type:"symbol",minzoom:14.3,filter:["in",["get","kind"],["literal",["major_road","highway"]]],layout:{"symbol-placement":"line","text-field":["get","name"],"text-font":["noto"],"text-size":11},paint:{"text-color":"#c5cdf5","text-halo-color":"#141a4a","text-halo-width":1.4}}),
    lop("tenkhu","places",{type:"symbol",minzoom:10,maxzoom:14.5,filter:["all",["in",["get","kind"],["literal",["neighbourhood","macrohood"]]],["!",["in","Khu ph",["get","name"]]],["!",["in","Ấp ",["get","name"]]]],layout:{"text-field":["get","name"],"text-font":["noto"],"text-size":Z(10,10,14,13),"text-max-width":7},paint:{"text-color":"#aab4ee","text-halo-color":"#141a4a","text-halo-width":1.4,"text-opacity":.85}}),
    {id:"gia",type:"symbol",source:"loai",minzoom:10.2,filter:["has","p"],layout:{"text-field":["get","p"],"text-font":["noto"],"text-size":Z(10.2,12.5,15,16),"text-offset":[0,-1.15],"text-anchor":"bottom","icon-image":["concat","ve-",["get","l"]],"icon-text-fit":"both","icon-text-fit-padding":[2,8,3,8],"symbol-sort-key":["get","s"],"icon-padding":3},paint:{"text-color":"#0d1340"}},
    {id:"ten",type:"symbol",source:"loai",minzoom:13.6,layout:{"text-field":["get","t"],"text-font":["noto"],"text-size":11.5,"text-offset":[0,.9],"text-anchor":"top","text-max-width":9,"text-optional":true,"symbol-sort-key":["get","s"]},paint:{"text-color":MAU,"text-halo-color":"#0d1340","text-halo-width":1.6}},
    {id:"chonvong",type:"circle",source:"chon",paint:{"circle-color":"rgba(0,0,0,0)","circle-radius":Z(9,9,15,18),"circle-stroke-color":"#fff","circle-stroke-width":3}},
  ]});
export function taoBanDo(el,{chamCho,sanSang,dongMay}){
  addProtocol("pmtiles",new Protocol().tile);
  const m=new BanDo({container:el,style:kieu(),center:[106.7062,10.777],zoom:14.6,pitch:74,bearing:-52,minZoom:9.4,maxZoom:17.8,maxPitch:78,maxBounds:[[106.3,10.5],[107.1,11.05]],attributionControl:false,dragRotate:true,fadeDuration:200,pixelRatio:Math.min(devicePixelRatio,2),canvasContextAttributes:{antialias:true},localIdeographFontFamily:"sans-serif"});
  let troi=null,le={top:60,bottom:0,left:0,right:0},diem=[],loai=null;
  const nha=(ds,chon)=>{ // đèn trong nhà quanh các chỗ đã đi (vàng) và chỗ đang xem (cam)
    const g=p=>["distance",{type:"MultiPoint",coordinates:p}],co=["interpolate",["linear"],["coalesce",["get","height"],6],0,"#2a3578",30,"#3c4ea0",120,"#6573c9",300,"#9aa0ea"];
    const e=["case"];if(ds.length)e.push(["<",g(ds),320],"#ffcb45");if(chon)e.push(["<",g([chon]),140],"#ffb35c");
    m.setPaintProperty("nha","fill-extrusion-color",e.length>1?[...e,co]:co);
  };
  let daDi=[],dangXem=null;
  // tấm vé nhỏ mang giá, tự giãn theo chữ, cùng dáng với vé trong giao diện
  const veNho=mau=>{const w=36,h=24,k=2,c=document.createElement("canvas");c.width=w*k;c.height=h*k;const x=c.getContext("2d");x.scale(k,k);x.fillStyle=mau;x.beginPath();x.roundRect(0,0,w,h-4,4);x.fill();x.beginPath();x.moveTo(w/2-4,h-4.5);x.lineTo(w/2,h);x.lineTo(w/2+4,h-4.5);x.fill();x.globalCompositeOperation="destination-out";for(const a of[0,w]){x.beginPath();x.arc(a,(h-4)/2,3,0,7);x.fill()}return x.getImageData(0,0,w*k,h*k)};
  m.on("load",()=>{for(const[l,v]of Object.entries(LOAI))m.addImage("ve-"+l,veNho(v.mau),{pixelRatio:2,stretchX:[[14,26],[46,58]],stretchY:[[6,12],[28,34]],content:[10,4,62,36]});sanSang?.()});
  m.on("error",e=>{if(/webgl/i.test(e.error?.message||""))dongMay?.()});
  const dung=()=>{if(troi){cancelAnimationFrame(troi);troi=null}};
  ["mousedown","touchstart","wheel"].forEach(t=>m.on(t,dung));
  const bam=p=>{const r=22,f=m.queryRenderedFeatures([[p.x-r,p.y-r],[p.x+r,p.y+r]],{layers:["den","gia","dicham"]});if(!f.length)return;
    const ga=f.map(a=>{const q=m.project(a.geometry.coordinates);return[Math.hypot(q.x-p.x,q.y-p.y)-(a.properties.co?6:0),a]}).sort((a,b)=>a[0]-b[0])[0][1];chamCho(ga.properties)};m.on("click",e=>bam(e.point));
  m.on("mousemove",e=>{m.getCanvas().style.cursor=m.queryRenderedFeatures(e.point,{layers:["den","gia"]}).length?"pointer":""});
  const api={m,
    le(v){le={...le,...v}},
    den(ds){diem=ds;m.getSource("den").setData(FC(ds.map(d=>D(d.x,d.y,d))))},
    cham(x,y){const r=m.getCanvas().getBoundingClientRect();bam({x:x-r.x,y:y-r.y})},
    hon(ds,nhan){m.getSource("loai").setData(FC(ds.map((c,i)=>D(c.x,c.y,{id:c.id,t:c.t,l:c.l,s:i%7,p:nhan(c)}))));m.setLayoutProperty("ten","visibility","none")}, // vé đủ loại cho trang chủ
    // Tắt đèn các loại khác, chỉ để sáng loại đang xem
    loai(l,ds,nhanGia){loai=l;m.setLayoutProperty("ten","visibility","visible");const f=l?["==",["get","l"],l]:null;m.setFilter("den",f);m.setFilter("dentoa",f);
      m.getSource("loai").setData(FC(l?ds.map(c=>D(c.x,c.y,{id:c.id,t:c.t,l,s:nhanGia(c)?c._s||0:1e9,...(nhanGia(c)?{p:nhanGia(c)}:{})})):[]));
      m.setPaintProperty("dentoa","circle-opacity",l?["case",["==",["get","co"],1],.95,.4]:["case",["==",["get","co"],1],.6,.3])},
    chi(ids){const f=ids?["in",["get","id"],["literal",ids]]:null;m.setFilter("ten",f);m.setFilter("gia",f?["all",["has","p"],f]:["has","p"])},
    chon(c){dangXem=c?[c.x,c.y]:null;m.getSource("chon").setData(FC(c?[D(c.x,c.y,{})]:[]));nha(daDi,dangXem)},
    di(ds){daDi=ds.map(c=>[c.x,c.y]);m.getSource("di").setData(FC(ds.map(c=>D(c.x,c.y,{id:c.id,l:c.l}))));nha(daDi,dangXem)},
    bay(o,t=1300){dung();const k={padding:le,...o};giam?m.jumpTo(k):m.flyTo({...k,duration:t,essential:true,curve:1.25})},
    toi(c,o={}){this.bay({center:[c.x,c.y],zoom:15.6,pitch:62,bearing:-24,...o})},
    vua(ds,o={}){dung();if(!ds.length)return;if(ds.length===1)return this.toi(ds[0],{zoom:14.4});let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const p of ds){a=Math.min(a,p.x);b=Math.min(b,p.y);c=Math.max(c,p.x);d=Math.max(d,p.y)}
      // tự tính độ phóng: fitBounds cộng dồn lề với lần trước nên lệch khi tấm dưới cao
      const h=m.getContainer(),W=Math.max(90,h.clientWidth-le.left-le.right-70),H=Math.max(90,h.clientHeight-le.top-le.bottom-60),dx=(c-a)/360||1e-6,dy=(d-b)/360/Math.cos(b*Math.PI/180)||1e-6;
      this.bay({center:[(a+c)/2,(b+d)/2],zoom:Math.max(9.6,Math.min(15.4,Math.log2(Math.min(W/dx,H/dy)/512))),pitch:38,bearing:0,...o})},
    troi(){dung();if(giam)return;let t0=performance.now();const b=()=>{const t=performance.now();if(!document.hidden)m.setBearing(m.getBearing()+(t-t0)*.0011);t0=t;troi=requestAnimationFrame(b)};troi=requestAnimationFrame(b)},
    dung,
    nhip(c){ // vòng sáng lan ra khi bật đèn
      if(giam)return;const e=document.createElement("i");e.className="nhip";const k=new Marker({element:e}).setLngLat([c.x,c.y]).addTo(m);setTimeout(()=>k.remove(),1500)},
    toiDay(v){const e=document.createElement("i");e.className="toi";this._t?.remove();this._t=new Marker({element:e}).setLngLat([v.x,v.y]).addTo(m)},
  };return api;
}
