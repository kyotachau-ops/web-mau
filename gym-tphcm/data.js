// Mọi giá lấy từ trang chính thức của phòng tập, tra ngày 26/12/2026. Không có giá chính thức thì plans để rỗng.
// plan: m = số tháng được tập, p = tổng tiền (đồng). Địa chỉ: [tên, địa chỉ, quận cũ, giờ mở, giờ đóng, {w:có khu nữ, p1:giá 1 tháng riêng, n:ghi chú}]
const W = "https://diachi.waysstation.vn/";
const NGAY_TRA = "26/12/2026";
const GYMS = [
{ id:"ways", ten:"Ways Station", web:W, plans:[{m:1,p:320000},{m:4,p:960000,n:"mua 3 tặng 1"}],
  xe:"Miễn phí xe máy", thu:"Trang không ghi vé ngày hay tập thử. Gói nhỏ nhất là 1 tháng.", 
  co:["Tập được mọi chi nhánh","Nước, khăn, máy lạnh miễn phí","Cho PT tự do vào dạy, không thu phụ phí"],
  biet:["Phòng 24/24 thì ban đêm bấm chuông để được mở cửa.","Không có PT của phòng. Cần người kèm thì tự thuê PT ngoài.","Khu chỉ dành cho nữ tính giá riêng: 419.000đ/tháng một chi nhánh, 439.000đ/tháng mọi chi nhánh.","Một số chi nhánh nghỉ Tết Dương lịch từ 1/1 đến 3/1/2027."],
  hop:"Người muốn trả từng tháng và tự tập", khonghop:"Người cần PT của phòng kèm từ đầu",
  cn:[
  ["An Dương Vương","395 An Dương Vương","Quận 6",0,24],["Mã Lò","189B Mã Lò","Bình Tân",5,24],
  ["Phạm Hùng","C3/3 Phạm Hùng, đối diện số 351","Bình Chánh",0,24,{w:1}],["Bình Đông","599 Bình Đông","Quận 8",5,24,{n:"dự kiến mở 28/12/2026",mo:"2026-12-28"}],
  ["Tân Quy","69 đường 25, gần Nguyễn Thị Thập","Quận 7",0,24,{w:1}],["976 Huỳnh Tấn Phát","976 Huỳnh Tấn Phát","Quận 7",0,24,{w:1}],["298 Huỳnh Tấn Phát","298 Huỳnh Tấn Phát, lối vào cạnh ngân hàng MB","Quận 7",5,22.5],["Lê Văn Lương","143 Lê Văn Lương","Nhà Bè",5,24],
  ["Cư xá Lữ Gia","15 đường số 2, cư xá Lữ Gia","Quận 11",5,22.5,{w:1}],["Đồng Nai","58 Đồng Nai","Quận 10",0,24,{w:1}],["Nguyễn Thị Nhỏ","147 Nguyễn Thị Nhỏ","Quận 5",5,24],
  ["Đông Hồ","45B Đông Hồ","Tân Bình",5,22.5],["Thái Thị Nhạn","1 Thái Thị Nhạn","Tân Bình",0,24,{w:1}],["Kênh Tân Hóa","58 Kênh Tân Hóa","Tân Phú",5,22.5,{w:1}],["Nguyễn Quý Anh","86 Nguyễn Quý Anh","Tân Phú",0,24],
  ["Tô Ký","346 Tô Ký","Quận 12",0,24],["Đông Hưng Thuận 2","121B Đông Hưng Thuận 2","Quận 12",0,24],["Nguyễn Thị Kiêu","111 Nguyễn Thị Kiêu","Quận 12",5,22.5],["Hiệp Thành 23","12 Hiệp Thành 23","Quận 12",5,22.5],
  ["Lê Đức Thọ","1468 Lê Đức Thọ","Gò Vấp",0,24,{w:1}],["Nguyễn Văn Lượng","70 Nguyễn Văn Lượng","Gò Vấp",5,22.5],["Dương Quảng Hàm","262 Dương Quảng Hàm","Gò Vấp",0,24],["Lê Lợi","Hẻm 66 Lê Lợi","Gò Vấp",5,24,{w:1}],["Quang Trung","770 Quang Trung","Gò Vấp",5,22.5],
  ["Phan Huy Ôn","9 Phan Huy Ôn","Bình Thạnh",0,24,{w:1}],["Hoàng Hoa Thám","64 Hoàng Hoa Thám","Bình Thạnh",5,22.5],["Bạch Đằng","256 Bạch Đằng","Bình Thạnh",0,24,{w:1}],["Nguyễn Xí","181 Nguyễn Xí","Bình Thạnh",5,22.5],["165 Ung Văn Khiêm","165 Ung Văn Khiêm","Bình Thạnh",0,24],["123 Ung Văn Khiêm","123 Ung Văn Khiêm","Bình Thạnh",5,22.5],
  ["Hoàng Văn Thụ","Hẻm 202B/1 Hoàng Văn Thụ","Phú Nhuận",0,24],["Đào Duy Anh","15 Đào Duy Anh","Phú Nhuận",5,22.5],
  ["Hiệp Bình","135 Hiệp Bình","Thủ Đức",0,24],["Quốc lộ 13","361 Quốc lộ 13","Thủ Đức",5,22.5],["Dân Chủ","56F Dân Chủ","Thủ Đức",0,24],["Trần Thị Điệu","51 Trần Thị Điệu","Quận 9",5,22.5],["Trương Văn Hải","6 Trương Văn Hải","Quận 9",0,24],["Man Thiện","184 Man Thiện","Quận 9",5,22.5,{w:1}],["Nguyễn Văn Tăng","361 Nguyễn Văn Tăng","Quận 9",5,24]]},

{ id:"tng", ten:"The New Gym", web:"https://thenewgym.vn/bang-gia-the-new-gym/", plans:[{m:1,p:399000},{m:6,p:1799000}], ngay:199000,
  xe:"Miễn phí xe máy", thu:"Tập thử 3 ngày miễn phí cho khách lần đầu, đăng ký trên trang của phòng.", mienphi:"3 ngày miễn phí",
  co:["Lớp tập nhóm miễn phí","Gói 6 tháng tập được mọi chi nhánh","Bảo lưu 100.000đ mỗi lần, tối đa 30 ngày"],
  chinhsach:"https://thenewgym.vn/chinh-sach-membership/",
  biet:["Nghỉ giữa chừng gói 6 tháng: phòng trừ 199.000đ cho mỗi ngày đã qua, kể cả ngày không đi. Từ ngày thứ 10 là không còn tiền để hoàn.","Nếu chi nhánh đóng cửa mà không có chỗ thay thế anh chị chấp nhận, phòng hoàn theo số ngày còn lại.","Từ 22h đến 6h: máy lạnh và phòng thay đồ chính tạm ngưng, chỉ còn quạt và tủ đồ ngoài.","Đông nhất 18h đến 21h. Vắng trước 8h, 11h đến 14h và sau 22h.","Gói 1 tháng chỉ tập ở chi nhánh đã mua.","Gói tự gia hạn rẻ hơn 30.000 đến 50.000đ nhưng trừ tiền qua thẻ. Muốn hủy phải báo trước 4 ngày."],
  hop:"Người tập giờ lạ và thích có lớp nhóm", khonghop:"Người hay tập khuya mà cần máy lạnh, phòng tắm",
  cn:[["Lê Hồng Phong","197C Lê Hồng Phong","Quận 5",0,24,{p1:389000}],["Lý Thường Kiệt","299/7 Lý Thường Kiệt","Quận 11",0,24,{p1:349000}],["Nguyễn Chí Thanh","332 Nguyễn Chí Thanh","Quận 10",0,24],["Nam Kỳ Khởi Nghĩa","264 Nam Kỳ Khởi Nghĩa","Quận 3",0,24],["Điện Biên Phủ","256 Điện Biên Phủ","Quận 3",0,24,{p1:389000}],["Phan Đăng Lưu","181 Phan Đăng Lưu","Phú Nhuận",0,24],["Ung Văn Khiêm","58D Ung Văn Khiêm","Bình Thạnh",0,24],["Hậu Giang","1068 Hậu Giang","Quận 6",0,24,{p1:389000}],["Nguyễn Thị Thập","128 Nguyễn Thị Thập","Quận 7",0,24],["Âu Cơ","307-309 Âu Cơ","Tân Phú",0,24],["Quang Trung","185-189 Quang Trung","Gò Vấp",0,24],["Cộng Hòa","365 Cộng Hòa","Tân Bình",0,24,{p1:389000}]]},

{ id:"quan", ten:"CLB Gym Quân", web:"https://clbgymquan.com/", plans:[{m:1,p:400000},{m:3,p:1000000},{m:6,p:2000000},{m:12,p:3800000}],
  xe:"", thu:"", co:["Học sinh, sinh viên, bộ đội giảm 10%","Nước, trà đá, chuối miễn phí"],
  biet:["Xông hơi tính riêng 30.000đ/lần.","Thêm yoga và aerobic thì gói tổng 700.000đ/tháng.","Gói 6 tháng bằng đúng hai lần gói 3 tháng, nên mua 3 tháng một lần cho nhẹ."],
  hop:"Người ở Gò Vấp thích phòng nhỏ", khonghop:"Người cần tập sau 21h30",
  cn:[["Cityland","83 Trần Thị Nghỉ","Gò Vấp",5,21.5],["Chung cư K26","Lầu trệt lô N006, chung cư K26 Dương Quảng Hàm","Gò Vấp",5,21.5]]},

{ id:"leon", ten:"Leontina Gym", web:"http://leontinagym.vn/", plans:[{m:1,p:500000},{m:3,p:1500000},{m:6,p:3000000},{m:12,p:6000000}], khoang:"Trang ghi khoảng giá, ví dụ 1 tháng từ 450.000 đến 500.000đ, 12 tháng từ 3 đến 6 triệu. Bảng này tính theo mức cao nhất, nên hỏi điều kiện để được mức thấp.",
  xe:"", thu:"", co:["Tập được cả 2 chi nhánh","1 buổi PT chỉ cách dùng máy","PT tự do được vào dạy"],
  biet:["Chủ nhật đóng lúc 20h30.","Giá dao động rất rộng ở gói dài. Hỏi rõ mức của mình trước khi trả."],
  hop:"Người ở Tân Bình cần được chỉ máy buổi đầu", khonghop:"Người cần giá cố định, biết trước",
  cn:[["Nguyễn Đức Thuận","11/25 Nguyễn Đức Thuận","Tân Bình",6,21.5],["Ngô Bệ","16 Ngô Bệ","Tân Bình",6,21.5]]},

{ id:"citi", ten:"Citigym", web:"https://citigym.asia/en/chinh-sach-gia", plans:[{m:1,p:750000},{m:3,p:2137000},{m:6,p:4050000},{m:12,p:7200000}], khoang:"Đây là hạng Basic. Trang ghi cả 7.200.000 và 7.650.000đ cho gói 12 tháng, các hạng cao hơn từ 1.250.000đ/tháng.",
  xe:"", thu:"", co:["Còn 6 câu lạc bộ, theo thông báo của phòng ngày 17/11/2026"],
  biet:["Tháng 11/2026 hệ thống đã ngừng 3 câu lạc bộ: Vạn Hạnh Mall, Lê Văn Việt, Quang Trung.","Tuổi Trẻ ngày 16/11 ghi nhận có nơi thiếu nước, thiếu khăn, cắt bớt lớp. Nên ghé xem tận nơi trước."],
  tin:"https://tuoitre.vn/citigym-dong-cua-hoan-toan-2-co-so-o-tphcm-10026111618040208.htm",
  hop:"Người muốn phòng lớn và trả từng tháng", khonghop:"Người định mua thẻ dài",
  cn:[["Thành Thái","52 Thành Thái","Quận 10"],["Phổ Quang","119 Phổ Quang","Phú Nhuận"],["Bến Vân Đồn","34-35 Bến Vân Đồn","Quận 4"],["Sunrise","23-25-27 Nguyễn Hữu Thọ","Quận 7"],["Điện Biên Phủ","526 Điện Biên Phủ","Bình Thạnh"],["Trường Chinh","2 Trường Chinh","Tân Phú"]]},

{ id:"bro", ten:"GYMBRO", web:"https://www.gymbro.vn/cac-goi-dang-ap-dung", plans:[{m:1,p:999000},{m:4,p:2999000,n:"mua 3 tặng 1"},{m:9,p:5999000,n:"mua 6 tặng 3"},{m:20,p:11999000,n:"mua 12 tặng 8"}], ngay:199000,
  xe:"Có bãi giữ xe, trang không ghi phí", thu:"Vé ngày 199.000đ, vé tuần 849.000đ.", co:["Có tủ đồ và khăn tại quầy","Có quầy đồ ăn trong phòng"],
  biet:["Trang vẫn còn bài cũ ghi địa chỉ 4 Phạm Ngũ Lão. Bảng giá mới ghi 33-35-37 Yersin, nên gọi hỏi trước khi đi."],
  hop:"Người làm ở trung tâm Quận 1, khách du lịch", khonghop:"Người cần giá dưới 500.000đ/tháng",
  cn:[["Yersin","33-35-37 Yersin","Quận 1",6,22]]},

{ id:"any", ten:"Anytime Fitness The Leaf", web:"https://anytimefitnesstheleaf.vn/pages/bang-gia", plans:[{m:1,p:1199000},{m:15,p:10788000}], cong:"phí chìa khóa từ và phí gia nhập, trang không ghi số tiền",
  xe:"Miễn phí đỗ xe", thu:"", co:["Dùng thẻ tại hệ thống Anytime Fitness trên thế giới","Lớp yoga nhóm miễn phí"],
  biet:["Giá chưa gồm phí chìa khóa từ và phí gia nhập. Hỏi tổng tiền tháng đầu trước khi ký.","Quyền chuyển nhượng và đóng băng chỉ có ở gói 15 tháng trở lên."],
  hop:"Người hay đi nước ngoài, ở Phú Mỹ Hưng", khonghop:"Người muốn biết ngay tổng tiền tháng đầu",
  cn:[["The Leaf","31/1 đường 15, Midtown","Quận 7",0,24]]},

{ id:"your", ten:"YourFit", web:"https://www.yourfit.vn/pricing/membership-hybrid", plans:[{m:1,p:1500000},{m:3,p:3000000},{m:6,p:4500000},{m:12,p:7200000}], ngay:100000,
  xe:"", thu:"Vé lượt 100.000đ. Từ 16h đến 20h thứ Hai đến thứ Sáu là 200.000đ.", co:["Tầng 4 chỉ dành cho nữ","Thẻ ban ngày (trước 16h) rẻ hơn: 1.200.000đ/tháng"],
  biet:["Chủ nhật mở 8h đến 20h.","Vé lượt tính theo giờ vào, vào lúc 15h55 rẻ bằng nửa lúc 16h."],
  hop:"Người ngại chỗ đông, nữ muốn tập riêng", khonghop:"Người chỉ cần máy cơ bản, giá thấp",
  cn:[["Điện Biên Phủ","103 Điện Biên Phủ","Bình Thạnh",6,22,{w:1}]]},

{ id:"viva", ten:"ViVa Yoga & Fitness", web:"https://vfitness.vn/bang-gia/", plans:[{m:1,p:1800000}],
  xe:"", thu:"", co:["Gồm gym, yoga và lớp nhóm","Gói 2.000.000đ tập được cả 2 chi nhánh"],
  biet:["Tủ đồ riêng và phòng xông chỉ có ở gói 2.400.000đ/tháng.","Cuối tuần mở 7h đến 21h."],
  hop:"Người tập yoga là chính, thêm gym", khonghop:"Người chỉ tập tạ",
  cn:[["Tân Thuận","Số 8 đường số 3, khu Nam Long","Quận 7",5.75,21.5],["Bình Trưng","Số 1 đường 61, Đông Thủ Thiêm","Quận 2",5.75,21.5]]},

{ id:"cf", ten:"CrossFit Thảo Điền", web:"https://www.crossfitthaodien.com/vietnamesehome", plans:[{m:1,p:2600000}], khoang:"Gói 8 buổi mỗi tháng. 12 buổi 3.250.000đ, không giới hạn 4.200.000đ.", ngay:500000,
  xe:"", thu:"Vé lẻ 450.000 đến 500.000đ, hai trang của phòng ghi khác nhau.", co:["Tập theo lớp có huấn luyện viên"],
  biet:["Đây là lớp nhóm theo giờ, không phải phòng vào tập tự do lúc nào cũng được."],
  hop:"Người cần lịch và người dạy để có động lực", khonghop:"Người giờ giấc thất thường",
  cn:[["Thảo Điền","3-5 Lê Văn Miến","Quận 2"]]},

{ id:"lab", ten:"Lecao Athletic Base", web:"https://lecaoab.com/vi/services/standard-membership", plans:[{m:1,p:3300000},{m:3,p:8400000},{m:6,p:13800000},{m:12,p:24000000}], khoang:"Tính theo giá niêm yết. Trang đang ghi giá mừng khai trương 2.500.000đ/tháng, không ghi ngày hết hạn.",
  xe:"", thu:"Có đăng ký tập thử trên trang.", co:["Đo chỉ số ban đầu","Đặt chỗ trước nên không phải chờ máy"],
  biet:["Phải đặt chỗ trước mỗi buổi."], hop:"Người muốn phòng vắng, có đo và theo dõi", khonghop:"Người thích ghé lúc nào thì ghé",
  cn:[["Thảo Điền","129 Quốc Hương","Quận 2"]]},

{ id:"steel", ten:"House of STEEL", web:"https://www.steelsaigon.com/vi/house-membership", plans:[{m:1,p:4200000}], camket:12,
  xe:"", thu:"Gói làm quen 3.300.000đ cho khách mới: 1 tuần, 2 buổi kèm riêng, 1 buổi massage.", co:["Khu làm việc, xông khô, xông ướt, bồn lạnh","15 buổi lớp mỗi tháng","Có sẵn khăn và đồ tập"],
  biet:["Trả hằng tháng nhưng hợp đồng 12 tháng, tức cam kết 50.400.000đ.","Cuối tuần đóng lúc 20h."],
  hop:"Người muốn vừa làm việc vừa tập một chỗ", khonghop:"Người chưa chắc tập được một năm",
  cn:[["Phú Mỹ Hưng","92-96 Hà Huy Tập","Quận 7",6,22]]},

{ id:"up", ten:"UP GYM", web:"https://upgym.vn/", plans:[], tu:"Từ 395.000đ/tháng khi mua từ 3 tháng", 
  xe:"Miễn phí gửi xe", thu:"", co:["Xông hơi miễn phí cho hội viên","Phòng ghi là cho đóng lẻ từng tháng"],
  biet:["Trang không ghi giá gói 1 tháng và giá đủ từng gói, phải hỏi báo giá.","Chủ nhật mở 8h đến 20h."],
  hop:"Người ở Quận 6, 7, 8 thích xông hơi", khonghop:"Người không muốn phải hỏi giá",
  cn:[["Hồng Bàng","787-791 Hồng Bàng","Quận 6",6,22],["Lâm Văn Bền","80 Lâm Văn Bền","Quận 7",6,22],["Hưng Phú","95C Hưng Phú","Quận 8",6,22]]},

{ id:"ssm", ten:"SSM Gym", web:"https://ssmgym.com/", plans:[], tu:"Một chỗ ghi 279.000đ/tháng, chỗ khác ghi từ 440.000đ/tháng",
  xe:"", thu:"", co:["Tập được 3 chi nhánh","Xông hơi, tắm nóng lạnh, tủ đồ"],
  biet:["Trang ghi hai mức giá khác nhau và không nói phải mua mấy tháng. Hỏi rõ trước khi đến."],
  hop:"Sinh viên ở Quận 7, Gò Vấp", khonghop:"Người không muốn phải hỏi giá",
  cn:[["Huỳnh Tấn Phát","1117-1119 Huỳnh Tấn Phát","Quận 7",5,22],["Nguyễn Văn Quỳ","21-23 Nguyễn Văn Quỳ","Quận 7",5,22],["Lê Đức Thọ","261 Lê Đức Thọ","Gò Vấp",5,22]]},

{ id:"phuc", ten:"Phúc Anh Gym", web:"https://www.phucanhgym.vn/", plans:[], tu:"",
  xe:"Miễn phí xe máy, có mái che", thu:"", co:["Chuyên kèm riêng một thầy một trò"], biet:["Không thấy bảng giá trên trang chủ, phòng tư vấn qua điện thoại hoặc Zalo."],
  hop:"Người muốn có PT kèm ở Bình Tân", khonghop:"Người chỉ muốn tự tập",
  cn:[["Tên Lửa","166-168 đường số 1A, khu Tên Lửa","Bình Tân"]]},

{ id:"primal", ten:"Primal", web:"https://trainwithprimal.vn/membership", plans:[], tu:"",
  xe:"", thu:"Có buổi tập thử miễn phí.", co:["Tập theo lớp có huấn luyện viên"], biet:["Phòng không công bố giá trên trang."],
  hop:"Người muốn thử lớp trước rồi mới hỏi giá", khonghop:"Người cần so giá trước khi đi",
  cn:[["Thảo Điền","13 Nguyễn Duy Hiệu","Quận 2"]]}
];
const DA_DONG = [
 ["California Fitness & Yoga","Các phòng ở TP.HCM vẫn đóng cửa khi báo Dân trí đến ghi nhận ngày 11/12/2026.","https://dantri.com.vn/kinh-doanh/mat-bang-california-noi-xuat-hien-bang-ten-moi-noi-bi-ngung-cap-nuoc-20261211130505249.htm"],
 ["Citigym","Ba nơi đã ngừng từ tháng 11/2026: Vạn Hạnh Mall, Lê Văn Việt, Quang Trung. Sáu nơi còn lại vẫn mở, theo thông báo của phòng.","https://citigym.asia/citigym-duy-tri-he-thong-6-clb-kien-dinh-voi-chien-luoc-phat-trien-dai-han.html"],
 ["Elite Fitness","Đã đóng câu lạc bộ cuối cùng ở TP.HCM trong năm 2026.","https://tuoitre.vn/california-fitness-tiep-tuc-dong-cua-nhieu-ly-do-khien-phong-gym-lon-lao-dao-100261115185021863.htm"],
 ["Core Fitness & Yoga","Thông báo tạm ngưng từ tháng 8/2026.","https://tuoitre.vn/california-fitness-tiep-tuc-dong-cua-nhieu-ly-do-khien-phong-gym-lon-lao-dao-100261115185021863.htm"],
 ["Getfit Gym & Yoga","Ngừng từ tháng 2/2026.","https://tuoitre.vn/california-fitness-tiep-tuc-dong-cua-nhieu-ly-do-khien-phong-gym-lon-lao-dao-100261115185021863.htm"],
 ["Fit24","Ngừng toàn bộ phòng ở TP.HCM từ cuối năm 2024.","https://tuoitre.vn/california-fitness-tiep-tuc-dong-cua-nhieu-ly-do-khien-phong-gym-lon-lao-dao-100261115185021863.htm"]
];
if (typeof module!=="undefined") module.exports={GYMS,DA_DONG};
