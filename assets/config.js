/* =========================================================
   CẤU HÌNH WEBSITE
   Chỉ cần sửa file này. Sửa xong bấm "Commit changes",
   chờ khoảng 1 phút rồi tải lại trang web.
   Giữ nguyên dấu ngoặc kép "..." và dấu phẩy cuối dòng.
   ========================================================= */
window.CAU_HINH = {
  // ---- Thương hiệu và liên hệ ----
  thuongHieu: "Tên Thương Hiệu",
  khauHieu: "Bất động sản dòng tiền",
  moTaNgan: "Môi giới tòa nhà cho thuê, căn hộ dịch vụ và nhà mặt phố. Mỗi tòa có số phòng, doanh thu thuê và lợi suất để anh chị so sánh trước khi xem nhà.",
  chuyenVien: "Họ Tên",
  chucDanh: "Chuyên viên tư vấn",
  dienThoai: "0900000000",
  zalo: "0900000000",

  // Địa chỉ web. Bước "Cài đặt lần đầu" tự điền, không cần sửa tay.
  diaChiWeb: "https://batdongsandongtien.github.io/mau-web-bds/",

  // Màu điểm nhấn (dấu chấm sau tiêu đề, nút chính). Chỉ một màu.
  mauNhan: "#e8302a",

  // ---- Bảng hàng ----
  // Để trống sheetId thì web dùng dữ liệu minh họa trong data/mau-bang-hang.csv.
  // sheetId là đoạn mã giữa /d/ và /edit trong link Google Sheet.
  // Sheet phải chia sẻ "Bất kỳ ai có đường liên kết: Người xem".
  sheetId: "",
  sheetTab: "Web",

  // ---- Bản đồ ----
  // Vị trí giữa bản đồ khi chưa có tòa nào: [vĩ độ, kinh độ] và mức phóng.
  // Hà Nội [21.025, 105.81] · TP.HCM [10.78, 106.69] · Đà Nẵng [16.06, 108.21]
  banDo: { tam: [21.025, 105.81], zoom: 12 },

  // ---- Trang giới thiệu ----
  // Ảnh: thay file trong thư mục assets/img/gioi-thieu/ (giữ nguyên tên file).
  nguoiPhuTrach: {
    trichDan: "Số liệu trước, lời chào sau.",
    moTa: "Môi giới bất động sản dòng tiền.",
    coAnh: false // đổi thành true sau khi tải ảnh chân dung lên assets/img/gioi-thieu/nguoi-phu-trach.jpg
  },

  // Dịch vụ: tối đa 6 mục. Biểu tượng chọn một trong:
  // toa-nha, cho-thue, van-hanh, phap-ly, thi-cong, vay-von, ban-do, tu-van
  dichVu: [
    { ten: "Môi giới tòa nhà", moTa: "Mua bán tòa nhà căn hộ dịch vụ, văn phòng, nhà mặt phố.", bieuTuong: "toa-nha" },
    { ten: "Thuê và cho thuê", moTa: "Tìm khách thuê cho chủ tòa; tìm mặt bằng cho bên cần thuê.", bieuTuong: "cho-thue" },
    { ten: "Tư vấn pháp lý", moTa: "Pháp lý mua bán và cho thuê.", bieuTuong: "phap-ly" }
  ],

  // Ba lý do khách nên làm việc với anh chị. Viết đúng sự thật,
  // không dùng từ so sánh tuyệt đối ("số 1", "tốt nhất"), không hứa lợi nhuận.
  lyDo: [
    { tieuDe: "Số liệu trước, lời chào sau", noiDung: "Mỗi tòa giới thiệu kèm doanh thu thuê và lợi suất hiện tại để anh chị so sánh." },
    { tieuDe: "Pháp lý xem trước khi chào", noiDung: "Điểm nào chưa rõ, chúng tôi ghi rõ là cần xác minh." },
    { tieuDe: "Vị trí trên bản đồ", noiDung: "Xem các tòa đang chào theo khu vực trên bản đồ trước khi hẹn xem nhà." }
  ],

  // Dòng chữ chạy ngang trang giới thiệu (để [] nếu không dùng)
  linhVuc: ["Môi giới", "Cho thuê", "Pháp lý", "Bản đồ"],

  // Dòng ghi nguồn mẫu web ở chân trang. Đổi thành false để ẩn.
  ghiNguon: true
};
