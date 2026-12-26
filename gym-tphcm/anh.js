/* Ảnh và video của từng phòng: lấy thẳng từ YouTube, do kênh ghi ở "kenh" đăng. Không lưu bản sao nào ở đây.
   Mỗi dòng: "địa chỉ đúng như data.js":[mã video, khung hình 1 đến 3, kiểu]
   Số thứ tư nếu có: phần muốn thấy nằm ở bao nhiêu phần trăm từ trên xuống.
   kiểu: d = quay dọc, v = quay dọc 4:5, n = quay ngang. Phòng không có ở đây thì trang ghi "Chưa có ảnh". */
const ANH={
 ways:{kenh:"Ways Station",cn:{
  "395 An Dương Vương":["OfkYhmXJ06g",2,"d"],
  "189B Mã Lò":["162zL9Pk1K8",1,"d"],
  "C3/3 Phạm Hùng, đối diện số 351":["MYU6B4OD-Mw",2,"d"],
  "69 đường 25, gần Nguyễn Thị Thập":["Ug5iyDBFGOs",2,"d"],
  "976 Huỳnh Tấn Phát":["1szIBF2k-YM",2,"d"],
  "143 Lê Văn Lương":["8kZd0c4w944",2,"d"],
  "15 đường số 2, cư xá Lữ Gia":["aPHrprufRNs",2,"d"],
  "58 Đồng Nai":["qx_5qPE3SrQ",1,"d"],
  "147 Nguyễn Thị Nhỏ":["W9YO_pbmLZo",1,"d"],
  "45B Đông Hồ":["MI5I9uGwcUg",2,"d"],
  "1 Thái Thị Nhạn":["otQo8BWLUuI",2,"d"],
  "58 Kênh Tân Hóa":["ks1MFwm5800",2,"d"],
  "86 Nguyễn Quý Anh":["-FK3s4j7_OM",2,"d"],
  "346 Tô Ký":["3GIDhjotjz4",2,"d"],
  "121B Đông Hưng Thuận 2":["cxBqV3SfMUE",3,"d"],
  "111 Nguyễn Thị Kiêu":["8Ir2bSaDhlI",3,"d"],
  "1468 Lê Đức Thọ":["sr_ZH5INzvo",3,"d"],
  "Hẻm 66 Lê Lợi":["vOHjMNtrRIo",3,"d"],
  "9 Phan Huy Ôn":["sodpgQEwHww",2,"d"],
  "64 Hoàng Hoa Thám":["bJj-yaffpxM",2,"d"],
  "256 Bạch Đằng":["FanJoAVh0Ao",3,"d"],
  "123 Ung Văn Khiêm":["U-6HsVFHXN0",2,"d"],
  "Hẻm 202B/1 Hoàng Văn Thụ":["-FNPRpEA5f8",2,"d"],
  "15 Đào Duy Anh":["CeIP9vJv6og",2,"d"],
  "135 Hiệp Bình":["uLpDoMSOsEk",2,"d"],
  "361 Quốc lộ 13":["pS_YtBgdJCo",2,"d"],
  "56F Dân Chủ":["RigADkGZl2M",2,"d"],
  "51 Trần Thị Điệu":["b0z-mkmTlYk",1,"d"],
  "6 Trương Văn Hải":["tXI0NAMMXHA",2,"d"],
  "184 Man Thiện":["wXggPvkObAQ",2,"d"]}},
 tng:{kenh:"The New Gym",cn:{
  "197C Lê Hồng Phong":["f59K3-Lw62A",1,"n"],
  "299/7 Lý Thường Kiệt":["pMWJnPCEw4g",3,"n"],
  "332 Nguyễn Chí Thanh":["fItKXgUJNVg",1,"n"],
  "264 Nam Kỳ Khởi Nghĩa":["rQ6ja5L-Jf4",2,"n"],
  "256 Điện Biên Phủ":["ejZjYVrd7Ag",2,"n"],
  "58D Ung Văn Khiêm":["tRe6JcEER_g",2,"n"],
  "1068 Hậu Giang":["0SkgXUU2iZ4",1,"n"],
  "128 Nguyễn Thị Thập":["0_nbeLeSFqg",2,"n"],
  "365 Cộng Hòa":["WhQJYjOw_Rk",3,"n"]}},
 citi:{kenh:"CITIGYM",cn:{
  "34-35 Bến Vân Đồn":["MfzV4vCehQU",2,"d",33],
  "2 Trường Chinh":["xXX7eIZaAoM",1,"n"]}},
 viva:{kenh:"VIVA Yoga & Fitness",cn:{
  "Số 8 đường số 3, khu Nam Long":["RXScgO79tK0",2,"d"],
  "Số 1 đường 61, Đông Thủ Thiêm":["Rwt-N4bKg1k",2,"n"]}},
 any:{kenh:"Anytime Fitness The Leaf",cn:{
  "31/1 đường 15, Midtown":["fTAhw6Q_sEs",2,"n"]}},
 steel:{kenh:"STEEL Fitness & Health",cn:{
  "92-96 Hà Huy Tập":["wg_FXyfWW5I",3,"d"]}},
 your:{kenh:"YourFit Private Gym",cn:{
  "103 Điện Biên Phủ":["HNpkXamGhWU",2,"v"]}},
 leon:{kenh:"Gymaster VietNam",cn:{
  "11/25 Nguyễn Đức Thuận":["qIm87j-GjU8",3,"n"],
  "16 Ngô Bệ":["lVXWdO8fn_g",1,"n"]}},
 cf:{kenh:"CrossFit Thao Dien",cn:{
  "3-5 Lê Văn Miến":["bzdNvd1Kp-M",3,"n"]}}
};
