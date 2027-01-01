// Tệp này do cong-cu/sai-gon/trang.py sinh ra. Sửa ở sw.mau.js rồi chạy lại.
const BAN="dld-b3cefb6eed",BANDO="dld-ban-do-1",TEP=["anh/anh.json", "anh/icon.svg", "anh/logo.svg", "anh/mau.webp", "anh/may-1.webp", "anh/may-2.webp", "anh/mon.json", "anh/trang.webp", "anh/v1772cc0.webp", "anh/v1be564c.webp", "anh/v2735344.webp", "anh/v2b98ad2.webp", "anh/v2bf0e11.webp", "anh/v38031bc.webp", "anh/v4c34b6a.webp", "anh/v566a5d2.webp", "anh/v56bc696.webp", "anh/v7447ffd.webp", "anh/v83bcaeb.webp", "anh/vb31823c.webp", "anh/vb73d6ad.webp", "anh/vd72b512.webp", "anh/vdfa21d0.webp", "css/app.css", "data/an.json", "data/cafe.json", "data/choi.json", "data/den.bin", "data/gym.json", "data/hoc.json", "data/phim.json", "data/thong-tin.json", "font/bangers-latin.woff2", "font/bangers-vietnamese.woff2", "font/barlow-latin-400.woff2", "font/barlow-latin-600.woff2", "font/barlow-vietnamese-400.woff2", "font/barlow-vietnamese-600.woff2", "font/noto/0-255.pbf", "font/noto/256-511.pbf", "font/noto/768-1023.pbf", "font/noto/7680-7935.pbf", "font/noto/8192-8447.pbf", "index.html", "js/anime.js", "js/app.js", "js/bando.js", "js/cauhinh.js", "js/chung.js", "js/chuot.js", "js/congtrinh.js", "js/doan.js", "js/dungnha.js", "js/gap.js", "js/hinh.js", "js/keo.js", "js/kho.js", "js/logic.js", "js/nha.js", "js/nhanvat.js", "js/nhom.js", "js/pho.js", "js/taonv.js", "js/tem.js", "js/tho.js", "js/xe.js", "lib/maplibre-gl-worker.mjs", "lib/maplibre-gl.mjs", "lib/pmtiles.mjs", "manifest.webmanifest"],MAP=["map/hcm.pmtiles","map/nha.pmtiles","map/xa.pmtiles"];
const u=p=>new URL(p,registration.scope).href,CO=new Set(TEP.map(u));
addEventListener("install",e=>e.waitUntil((async()=>{const c=await caches.open(BAN);await c.addAll(TEP.map(p=>new Request(u(p),{cache:"reload"})));await skipWaiting()})()));
addEventListener("activate",e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith("dld-")&&k!==BAN&&k!==BANDO)await caches.delete(k);await clients.claim()})()));
const khoi={};
// Trả từng khúc của tệp bản đồ đã tải, đúng như máy chủ trả
async function khuc(r,h){if(!khoi[h]){const c=await(await caches.open(BANDO)).match(h);if(!c)return fetch(r);khoi[h]=await c.blob()}const k=khoi[h];
  const m=/bytes=(\d+)-(\d*)/.exec(r.headers.get("range")||"");if(!m)return new Response(k);const a=+m[1],b=Math.min(m[2]?+m[2]:k.size-1,k.size-1);
  return new Response(k.slice(a,b+1),{status:206,headers:{"content-range":`bytes ${a}-${b}/${k.size}`,"content-length":String(b-a+1),"content-type":"application/octet-stream"}})}
addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const h=r.url.split(/[?#]/)[0];
  if(MAP.some(p=>h===u(p)))return e.respondWith(khuc(r,h));
  const trang=h===u("")||h===u("index.html")?u("index.html"):h;if(!CO.has(trang))return;
  e.respondWith(caches.open(BAN).then(c=>c.match(trang)).then(x=>x||fetch(r)))});
addEventListener("message",e=>{if(e.data!=="tai-ban-do")return;const bao=t=>e.source.postMessage(t);
  e.waitUntil((async()=>{try{for(const p of MAP){const r=await fetch(u(p),{cache:"reload"});if(r.status!==200)throw 0;await(await caches.open(BANDO)).put(u(p),r);delete khoi[u(p)]}bao("xong")}catch{bao("loi")}})())});
