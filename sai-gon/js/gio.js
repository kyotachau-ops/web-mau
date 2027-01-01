// Giờ mở cửa và chỗ đứng của một giá so với các chỗ cùng loại. Chỉ tính toán, không đụng giao diện.
const ph=(h,m)=>+h*60+ +(m||0),chu=p=>`${Math.floor(p/60)}h${p%60?String(p%60).padStart(2,"0"):""}`;
// "6h đến 14h, 16h30 đến 21h" thành các khoảng phút. Kiểu ghi lạ thì trả null để không đoán bừa
export function docGio(s){if(!s)return null;if(/ngày đêm/.test(s))return[[0,1440]];const o=[];for(const k of s.split(",")){const r=k.trim().match(/^(\d{1,2})h(\d{2})? đến (\d{1,2})h(\d{2})?$/);if(!r)return null;const a=ph(r[1],r[2]);let b=ph(r[3],r[4]);if(b<=a)b+=1440;o.push([a,b])}return o}
// Phút trong ngày theo giờ Việt Nam, dù máy để múi giờ nào
export const phutVN=(d=new Date())=>((d.getUTCHours()+7)%24)*60+d.getUTCMinutes();
export function luc(s,p){const K=docGio(s);if(!K)return null;if(K[0][0]===0&&K[0][1]===1440)return{mo:true,chu:"Mở cả ngày đêm"};
  for(const[a,b]of K)for(const q of[p,p+1440])if(q>=a&&q<b)return{mo:true,sat:b-q<=45,chu:b-q<=45?`Sắp đóng, ${chu(b%1440)}`:`Đang mở tới ${chu(b%1440)}`};
  const t=K.map(x=>x[0]).filter(a=>a>p).sort((a,b)=>a-b)[0]??Math.min(...K.map(x=>x[0]));return{mo:false,chu:`Đang đóng, mở lúc ${chu(t)}`}}
// Giá này đứng đâu: tỷ lệ chỗ đắt hơn, rẻ hơn và biểu đồ cột. Dưới 8 chỗ thì không nói gì
export function dungDau(gia,ds,cot=14){const s=ds.filter(x=>x>0).sort((a,b)=>a-b);if(!(gia>0)||s.length<8)return null;
  const dat=s.filter(x=>x>gia).length/s.length,re=s.filter(x=>x<gia).length/s.length,a=s[0],b=Math.max(s[Math.floor(s.length*.95)],gia,a+1),o=Array(cot).fill(0),vi=x=>Math.min(cot-1,Math.floor((Math.min(x,b)-a)/(b-a)*cot));
  s.forEach(x=>o[vi(x)]++);return{so:s.length,dat:Math.round(dat*100),re:Math.round(re*100),a,b,cot:o,o:vi(gia)}}
