// Thành phố kiểu phim hoạt hình, dựng từ nhà và đường thật. Mỗi chấm, mỗi tag là một chỗ có thật.
import {Map as BanDo,addProtocol,Marker} from "../lib/maplibre-gl.mjs";
import {Protocol} from "../lib/pmtiles.mjs";
import {LOAI} from "./cauhinh.js";
import {anhTag} from "./tem.js";
import {lopMuc} from "./anime.js";
const goc=new URL("..",import.meta.url).href,giam=matchMedia("(prefers-reduced-motion:reduce)").matches;
const Z=(...a)=>["interpolate",["linear"],["zoom"],...a],MAU=["match",["get","l"],...Object.entries(LOAI).flatMap(([k,v])=>[k,v.mau]),"#fff"];
const FC=f=>({type:"FeatureCollection",features:f}),D=(x,y,p)=>({type:"Feature",geometry:{type:"Point",coordinates:[x,y]},properties:p});
const XA=[{type:"MultiPoint",coordinates:[[0,0]]}];
const lop=(id,l,o)=>({id,source:"n","source-layer":l,...o});
// Buổi sáng kiểu phim hoạt hình: mảng màu phẳng, nét viền do lớp "muc" kẻ sau
const TROI="#5ab6ff",CO=["coalesce",["get","height"],7],SO=["%",["round",["+",["*",CO,7],["to-number",["coalesce",["id"],0]]]],6];
const TUONG=["match",SO,0,"#ffe8b8",1,"#ffb977",2,"#a9e2d6",3,"#ff9f8c",4,"#fbf6ea","#a8cdf8"],MAI=["match",SO,0,"#e8553d",1,"#c9432f",2,"#2f9f8c",3,"#fff1cf",4,"#e8553d","#3f78d6"];
const nhaDai=["interpolate",["linear"],CO,55,TUONG,75,"#a9dcff",200,"#7fbdff"];
const kieu=()=>({version:8,glyphs:goc+"font/{fontstack}/{range}.pbf",
  light:{anchor:"map",color:"#fff3da",intensity:.27,position:[1.3,215,42]},
  sky:{"sky-color":TROI,"horizon-color":TROI,"fog-color":"#bfe9ff","sky-horizon-blend":0,"horizon-fog-blend":.35,"fog-ground-blend":.72,"atmosphere-blend":0},
  sources:{n:{type:"vector",url:"pmtiles://"+goc+"map/hcm.pmtiles",attribution:"© OpenStreetMap"},
    den:{type:"geojson",data:FC([])},loai:{type:"geojson",data:FC([])},di:{type:"geojson",data:FC([])},chon:{type:"geojson",data:FC([])}},
  layers:[
    {id:"nen",type:"background",paint:{"background-color":"#f3e7c6"}},
    lop("dat","earth",{type:"fill",paint:{"fill-color":"#f3e7c6"}}),
    lop("xanh","landuse",{type:"fill",filter:["in",["get","kind"],["literal",["park","forest","wood","grass","golf_course","garden","nature_reserve","zoo","cemetery"]]],paint:{"fill-color":"#7fd45c"}}),
    lop("nuoc","water",{type:"fill",filter:["==",["geometry-type"],"Polygon"],paint:{"fill-color":"#1f8ff0"}}),
    lop("rach","water",{type:"line",filter:["==",["geometry-type"],"LineString"],minzoom:12,paint:{"line-color":"#1f8ff0","line-width":Z(12,.6,16,4)}}),
    lop("ngo","roads",{type:"line",minzoom:12.5,filter:["==",["get","kind"],"minor_road"],paint:{"line-color":"#d9cdb4","line-opacity":Z(12.5,.4,15,1),"line-width":Z(13,.6,17,9)}}),
    lop("quang","roads",{type:"line",filter:["in",["get","kind"],["literal",["major_road","highway"]]],layout:{"line-cap":"round","line-join":"round"},paint:{"line-color":"#fff8e6","line-width":Z(9,1,12,3.4,14,8,17,30)}}),
    lop("duong","roads",{type:"line",filter:["in",["get","kind"],["literal",["major_road","highway"]]],layout:{"line-cap":"round","line-join":"round"},paint:{"line-color":["match",["get","kind"],"highway","#ff9d2e","#767a9c"],"line-width":Z(9,.4,12,1.6,14,5,17,22)}}),
    lop("vach","roads",{type:"line",minzoom:14.6,filter:["in",["get","kind"],["literal",["major_road","highway"]]],paint:{"line-color":"#959ab8","line-width":Z(14.6,.6,17,2),"line-dasharray":[5,6]}}),
    lop("nha","buildings",{type:"fill-extrusion",minzoom:12.6,filter:["==",["get","kind"],"building"],paint:{"fill-extrusion-color":nhaDai,"fill-extrusion-height":Z(12.6,0,13.4,["*",1.25,CO]),"fill-extrusion-base":["coalesce",["get","min_height"],0],"fill-extrusion-opacity":1,"fill-extrusion-vertical-gradient":false}}),
    lop("mai","buildings",{type:"fill-extrusion",minzoom:13.6,filter:["all",["==",["get","kind"],"building"],["<",CO,55]],paint:{"fill-extrusion-color":MAI,"fill-extrusion-base":["*",1.25,CO],"fill-extrusion-height":["+",.9,["*",1.25,CO]],"fill-extrusion-vertical-gradient":false}}),
    {id:"den",type:"circle",source:"den",paint:{"circle-color":["case",["==",["get","co"],1],MAU,"#fff"],"circle-radius":Z(9,["case",["==",["get","co"],1],1.6,.7],12,["case",["==",["get","co"],1],3.2,1.3],15,["case",["==",["get","co"],1],6,3.2]),"circle-stroke-color":"#17142a","circle-stroke-width":Z(10,.4,13,1.2,15,2)}},
    {id:"dicham",type:"circle",source:"di",paint:{"circle-color":"#ffd21f","circle-radius":Z(9,3,15,8),"circle-stroke-color":"#17142a","circle-stroke-width":2.5}},
    lop("tenduong","roads",{type:"symbol",minzoom:15.5,filter:["in",["get","kind"],["literal",["major_road","highway"]]],layout:{"symbol-placement":"line","text-field":["get","name"],"text-font":["noto"],"text-size":11},paint:{"text-color":"#17142a","text-halo-color":"#fff8e6","text-halo-width":1.6}}),
    lop("tenkhu","places",{type:"symbol",minzoom:10,maxzoom:14.5,filter:["all",["in",["get","kind"],["literal",["neighbourhood","macrohood"]]],["!",["in","Khu ph",["get","name"]]],["!",["in","Ấp ",["get","name"]]]],layout:{"text-field":["get","name"],"text-font":["noto"],"text-size":Z(10,10,14,13),"text-max-width":7},paint:{"text-color":"#17142a","text-halo-color":"#ffffffe6","text-halo-width":1.8}}),
    {id:"gia",type:"symbol",source:"loai",minzoom:10.2,filter:["has","p"],layout:{"icon-image":["concat","tag|",["get","l"],"|",["get","p"]],"icon-size":Z(10.2,.66,13,.82,15.5,1),"icon-anchor":"bottom","icon-offset":[0,-4],"symbol-sort-key":["get","s"],"icon-padding":1}},
    {id:"ten",type:"symbol",source:"loai",minzoom:13.6,layout:{"text-field":["get","t"],"text-font":["noto"],"text-size":11.5,"text-offset":[0,.9],"text-anchor":"top","text-max-width":9,"text-optional":true,"symbol-sort-key":["get","s"]},paint:{"text-color":"#17142a","text-halo-color":"#fff","text-halo-width":2}},
    {id:"chonvong",type:"circle",source:"chon",paint:{"circle-color":"#ffd21f","circle-radius":Z(9,7,15,13),"circle-stroke-color":"#17142a","circle-stroke-width":3}},
  ]});
export function taoBanDo(el,{chamCho,sanSang,dongMay}){
  addProtocol("pmtiles",new Protocol().tile);
  const m=new BanDo({container:el,style:kieu(),center:[106.7062,10.777],zoom:14.6,pitch:74,bearing:-52,minZoom:9.4,maxZoom:17.8,maxPitch:83,maxBounds:[[106.3,10.5],[107.1,11.05]],attributionControl:false,dragRotate:true,fadeDuration:200,pixelRatio:Math.min(devicePixelRatio,2),canvasContextAttributes:{antialias:true},localIdeographFontFamily:"sans-serif"});
  let troi=null,le={top:60,bottom:0,left:0,right:0},diem=[],loai=null;
  const nha=chon=>{const g=chon&&["<",["distance",{type:"Point",coordinates:chon}],70]; // tòa nhà quanh chỗ đang xem đổi sang vàng
    m.setPaintProperty("nha","fill-extrusion-color",g?["case",g,"#ffd21f",nhaDai]:nhaDai);m.setPaintProperty("mai","fill-extrusion-color",g?["case",g,"#ff4d3d",MAI]:MAI)};
  let daDi=[],dangXem=null;
  const muc=lopMuc(m,[0x5a/255,0xb6/255,1]);
  m.setMissingStyleImageResolver(async id=>{const[t,l,p]=id.split("|");if(t==="tag"&&!m.hasImage(id))m.addImage(id,anhTag(l,p).data,{pixelRatio:2})});
  m.on("load",async()=>{await document.fonts.load("700 20px C","0đ").catch(()=>{});m.addLayer(muc.lop,"den");sanSang?.()});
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
    // Chỉ hiện chấm của loại đang xem
    loai(l,ds,nhanGia){loai=l;m.setLayoutProperty("ten","visibility","visible");m.setLayoutProperty("den","visibility",l?"visible":"none");if(l)m.setFilter("den",["==",["get","l"],l]);
      m.getSource("loai").setData(FC(l?ds.map(c=>D(c.x,c.y,{id:c.id,t:c.t,l,s:nhanGia(c)?c._s||0:1e9,...(nhanGia(c)?{p:nhanGia(c)}:{})})):[]))},
    chi(ids){const f=ids?["in",["get","id"],["literal",ids]]:null;m.setFilter("ten",f);m.setFilter("gia",f?["all",["has","p"],f]:["has","p"])},
    chon(c){dangXem=c?[c.x,c.y]:null;m.getSource("chon").setData(FC(c?[D(c.x,c.y,{})]:[]));nha(dangXem)},
    di(ds){daDi=ds.map(c=>[c.x,c.y]);m.getSource("di").setData(FC(ds.map(c=>D(c.x,c.y,{id:c.id,l:c.l}))));muc.S.cham=ds.map(c=>({x:c.x,y:c.y}));m.triggerRepaint()},
    trang(v){muc.S.dich=v?1:0;if(giam)muc.S.trang=muc.S.dich;m.triggerRepaint()},
    bay(o,t=1300){dung();muc.S.chan=o.chan||0;const k={padding:le,...o};giam?m.jumpTo(k):m.flyTo({...k,duration:t,essential:true,curve:1.25})},
    toi(c,o={}){this.bay({center:[c.x,c.y],zoom:15.6,pitch:62,bearing:-24,...o})},
    // nhân vật của người dùng, chạy xe tới chỗ đang xem
    nv(svg,v,noi,bam,lech=0){if(!v){this._n?.remove();this._n=null;return}const cu=this._n;if(!cu||cu.svg!==svg||cu.noi!==noi||cu.lech!==lech){const e=document.createElement("button");e.className="nv";e.setAttribute("aria-label",noi||"Nhân vật của bạn");e.innerHTML=(noi?`<span class="noi"></span>`:"")+`<span class="than1">${svg}</span>`;if(noi)e.firstChild.textContent=noi;e.onclick=x=>{x.stopPropagation();bam()};const g=cu?.getLngLat()||[v.x,v.y];cu?.remove();this._n=new Marker({element:e,anchor:"bottom",offset:[lech,8]}).setLngLat(g).addTo(m);Object.assign(this._n,{svg,noi,lech})}
      const k=this._n,a=k.getLngLat(),e=k.getElement(),t0=performance.now(),d=1500;if(giam||Math.hypot(a.lng-v.x,a.lat-v.y)<1e-6)return void k.setLngLat([v.x,v.y]);e.classList.add("chay");const lan=k.lan=(k.lan||0)+1;
      const b=()=>{if(k.lan!==lan)return;const q=Math.min(1,(performance.now()-t0)/d),u=q<.5?2*q*q:1-2*(1-q)**2;k.setLngLat([a.lng+(v.x-a.lng)*u,a.lat+(v.y-a.lat)*u]);if(q<1)requestAnimationFrame(b);else e.classList.remove("chay")};b()},
    // thành phố hóa trắng đen rồi màu loang ra từ chỗ vừa đi
    loang(c,giu){if(giam)return;const S=muc.S,moi={x:c.x,y:c.y,k:0};S.cham=[...S.cham.filter(q=>q.x!==c.x||q.y!==c.y),moi];S.trang=S.dich=1;const t0=performance.now();const b=()=>{const q=Math.min(1,(performance.now()-t0)/1500);moi.k=1.25*(1-(1-q)**3);m.triggerRepaint();if(q<1)requestAnimationFrame(b);else{moi.k=1;setTimeout(()=>{if(!giu())S.dich=0;m.triggerRepaint()},900)}};b()},
    vua(ds,o={}){dung();if(!ds.length)return;if(ds.length===1)return this.toi(ds[0],{zoom:14.4});let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const p of ds){a=Math.min(a,p.x);b=Math.min(b,p.y);c=Math.max(c,p.x);d=Math.max(d,p.y)}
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
