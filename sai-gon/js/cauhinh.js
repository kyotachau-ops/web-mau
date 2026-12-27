// Chỗ duy nhất cần sửa khi có trang Facebook, tên miền hoặc bộ đếm.
export const CAUHINH={
  trangFacebook:"",   // tên trang, ví dụ "dilandau". Có thì hiện nút Góp giá và Đây là chỗ của tôi.
  demNguoiXem:"",     // mã GoatCounter, ví dụ "dilandau". Trống thì không đếm gì.
  tenMien:"https://kyotachau-ops.github.io/web-mau/sai-gon/",
};
// dv: đơn vị so sánh của từng loại. Mỗi loại chỉ có MỘT đơn vị để hai chỗ bất kỳ luôn so được với nhau.
export const LOAI={
  an:  {ten:"Ăn uống",   mau:"#ff7a45",dv:"một người",      gon:"một người", dem:"quán",       nho:"Quán ăn, buffet",         nguoi:"người",gia:"Suất buffet người lớn, chưa thuế và nước"},
  cafe:{ten:"Cà phê",    mau:"#f5b13d",dv:"một ly",         gon:"một ly",    dem:"quán",       nho:"Giá ly sữa đá nhỏ nhất",  nguoi:"ly",   gia:"Ly cà phê sữa đá cỡ nhỏ nhất"},
  phim:{ten:"Xem phim",  mau:"#ff5c8a",dv:"một vé",         gon:"một vé",    dem:"rạp",        nho:"Vé 2D người lớn",         nguoi:"vé",   gia:"Vé 2D người lớn, ghế thường"},
  choi:{ten:"Vui chơi",  mau:"#2fd0a8",dv:"một vé",         gon:"một vé",    dem:"chỗ",        nho:"Bảo tàng, công viên",     nguoi:"vé",   gia:"Vé vào cổng một người lớn"},
  gym: {ten:"Tập gym",   mau:"#b38bff",dv:"tháng đầu",      gon:"tháng đầu", dem:"phòng",      nho:"Giá thẻ tháng",           nguoi:"tháng",gia:"Thẻ tập tháng đầu tiên"},
  hoc: {ten:"Học tiếng", mau:"#5cb8ff",dv:"mỗi giờ học",    gon:"mỗi giờ",   dem:"trung tâm",  nho:"Anh, Trung, Hàn, Nhật",   nguoi:"khóa", gia:"Học phí chia cho số giờ học"},
};
export const THU_TU=["an","cafe","phim","choi","gym","hoc"];   // thứ tự hiện
export const MA=["gym","phim","cafe","an","choi","hoc"];       // thứ tự trong den.bin, không đổi
export const DAU={g:"gym",p:"phim",c:"cafe",a:"an",v:"choi",h:"hoc"}; // chữ đầu của mã chỗ
// Ba việc làm khi tới lần đầu
export const LAN_DAU={
  an:["Hỏi giá đã gồm thuế và nước chưa","Đi đông thì gọi giữ bàn trước","Buffet thường giới hạn giờ ngồi, hỏi lúc vào"],
  cafe:["Quán chuỗi gọi món và trả tiền ở quầy trước","Nói rõ cỡ ly, cỡ nhỏ là giá trên vé","Hỏi mật khẩu wifi lúc nhận ly"],
  phim:["Đặt vé trên app rồi đưa mã cho nhân viên soát","Tới trước giờ chiếu 15 phút","Vé sinh viên mua tại quầy, mang thẻ"],
  choi:["Xem giờ đóng quầy vé, thường sớm hơn giờ đóng cửa","Mang CCCD hoặc thẻ sinh viên để được giảm","Đi buổi sáng cho đỡ nắng và đỡ đông"],
  gym:["Xin tập thử một buổi trước khi mua","Hỏi tổng tiền phải trả, gồm cả phí mở thẻ","Mang giày sạch, khăn và ổ khóa"],
  hoc:["Xin học thử hoặc kiểm tra đầu vào","Hỏi tổng số giờ và tiền giáo trình","Hỏi cách bảo lưu nếu phải nghỉ giữa khóa"],
};
