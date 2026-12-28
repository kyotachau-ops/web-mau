// Chỗ duy nhất cần sửa khi có trang Facebook, tên miền hoặc bộ đếm.
export const CAUHINH={
  trangFacebook:"",   // tên trang, ví dụ "dilandau". Có thì hiện nút Góp giá và Đây là chỗ của tôi.
  demNguoiXem:"",     // mã GoatCounter, ví dụ "dilandau". Trống thì không đếm gì.
  mayChu:"https://di-lan-dau.dilandau.workers.dev",          // địa chỉ máy chủ gom điểm trên Cloudflare, không có / ở cuối. Trống thì điểm chỉ nằm trên máy.
  turnstile:"0x4AAAAAAHEQF_UXz36mwkjy",       // mã công khai của Turnstile
  tenMien:"https://kyotachau-ops.github.io/web-mau/sai-gon/",
};
// dv: đơn vị so sánh của từng loại. Mỗi loại chỉ có MỘT đơn vị để hai chỗ bất kỳ luôn so được với nhau.
// Riêng ăn uống có hai kiểu, buffet và một phần ăn: đều là tiền cho một người, nhưng luôn ghi rõ kiểu nào (KIEU).
export const LOAI={
  an:  {ten:"Ăn uống",   mau:"#ff7a45",dv:"một phần",       gon:"một phần",  dem:"quán",       nho:"Cơm, phở, gà, buffet",    nguoi:"người",gia:"Một phần món chính, chưa tính nước"},
  cafe:{ten:"Cà phê",    mau:"#f5b13d",dv:"một ly",         gon:"một ly",    dem:"quán",       nho:"Giá ly sữa đá nhỏ nhất",  nguoi:"ly",   gia:"Ly cà phê sữa đá cỡ nhỏ nhất"},
  phim:{ten:"Xem phim",  mau:"#ff5c8a",dv:"một vé",         gon:"một vé",    dem:"rạp",        nho:"Vé 2D người lớn",         nguoi:"vé",   gia:"Vé 2D người lớn, ghế thường"},
  choi:{ten:"Vui chơi",  mau:"#2fd0a8",dv:"một vé",         gon:"một vé",    dem:"chỗ",        nho:"Bảo tàng, công viên",     nguoi:"vé",   gia:"Vé vào cổng một người lớn"},
  gym: {ten:"Tập gym",   mau:"#b38bff",dv:"tháng đầu",      gon:"tháng đầu", dem:"phòng",      nho:"Giá thẻ tháng",           nguoi:"tháng",gia:"Thẻ tập tháng đầu tiên"},
  hoc: {ten:"Học tiếng", mau:"#5cb8ff",dv:"mỗi giờ học",    gon:"mỗi giờ",   dem:"trung tâm",  nho:"Anh, Trung, Hàn, Nhật",   nguoi:"khóa", gia:"Học phí chia cho số giờ học"},
};
export const KIEU={mon:{ten:"Món bình dân",gon:"một phần"},buf:{ten:"Buffet",gon:"một suất buffet",gia:"Suất buffet người lớn, chưa thuế và nước"}};
export const THU_TU=["an","cafe","phim","choi","gym","hoc"];   // thứ tự hiện
export const MA=["gym","phim","cafe","an","choi","hoc"];       // thứ tự trong den.bin, không đổi
export const DAU={g:"gym",p:"phim",c:"cafe",a:"an",v:"choi",h:"hoc"}; // chữ đầu của mã chỗ
// Ba việc làm khi tới lần đầu
export const LAN_DAU={
  mon:["Hỏi trước có nhận thẻ không, nhiều quán chỉ nhận tiền mặt hoặc chuyển khoản","Hỏi trà đá và khăn lạnh có tính tiền không","Gọi thêm trứng, chả thì hỏi giá từng món"],
  an:["Hỏi giá đã gồm thuế và nước chưa","Đi đông thì gọi giữ bàn trước","Buffet thường giới hạn giờ ngồi, hỏi lúc vào"],
  cafe:["Quán chuỗi gọi món và trả tiền ở quầy trước","Nói rõ cỡ ly, cỡ nhỏ là giá trên vé","Hỏi mật khẩu wifi lúc nhận ly"],
  phim:["Đặt vé trên app rồi đưa mã cho nhân viên soát","Tới trước giờ chiếu 15 phút","Vé sinh viên mua tại quầy, mang thẻ"],
  choi:["Xem giờ đóng quầy vé, thường sớm hơn giờ đóng cửa","Mang CCCD hoặc thẻ sinh viên để được giảm","Đi buổi sáng cho đỡ nắng và đỡ đông"],
  gym:["Xin tập thử một buổi trước khi mua","Hỏi tổng tiền phải trả, gồm cả phí mở thẻ","Mang giày sạch, khăn và ổ khóa"],
  hoc:["Xin học thử hoặc kiểm tra đầu vào","Hỏi tổng số giờ và tiền giáo trình","Hỏi cách bảo lưu nếu phải nghỉ giữa khóa"],
};
// Các cặp mang ra so ở trang chủ. viec: đi sau con số, ví dụ "2 vé phim".
export const CAP=[
  {ten:"Xem phim",viec:"vé phim",sl:2,id:["p263d341","p7fcf721"]},
  {ten:"Cơm tấm",viec:"người ăn cơm tấm",sl:2,id:["a302e94a","a42671ab"]},
  {ten:"Buffet",viec:"người ăn buffet",sl:2,id:["a8d8bc59","ab794d37"]},
  {ten:"Ngắm cảnh",viec:"vé ngắm cảnh",sl:2,id:["v7447ffd","v38031bc"]},
  {ten:"Tập gym",viec:"tháng tập gym",sl:1,id:["g9b1aab5","g430b878"]},
];
// Bộ sưu tập ở trang chủ, chỉ gồm chỗ đã có ảnh được phép dùng.
export const BO=[
  {ten:"Miễn phí",id:["v2bf0e11","v566a5d2","vd72b512","vdfa21d0","v2735344"]},
  {ten:"Dưới 100.000đ",id:["v1772cc0","v2b98ad2","v1be564c","v56bc696","vb73d6ad"]},
  {ten:"Chơi cả buổi",id:["v38031bc","vb31823c","v83bcaeb","v4c34b6a","v7447ffd"]},
];
