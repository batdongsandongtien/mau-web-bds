---
name: web-bds-ban-do
description: Dựng và chỉnh website bảng hàng bất động sản có bản đồ từ repo mẫu "mau-web-bds" (HTML tĩnh trên GitHub Pages, dữ liệu từ Google Sheet, bản đồ Leaflet). Dùng khi người dùng muốn tạo web giới thiệu bất động sản, đổi thương hiệu, nhập tòa nhà vào bảng hàng, thêm tọa độ lên bản đồ, viết mô tả tòa, hoặc tạo ảnh thương hiệu (ảnh chia sẻ link, bìa Facebook, bìa Zalo, logo, ảnh bài đăng).
---

# Website bảng hàng bất động sản có bản đồ

Repo mẫu gồm 5 trang (`index`, `bang-hang`, `ban-do`, `toa-nha`, `bao-mat`). Mọi thông tin riêng nằm trong `assets/config.js`; dữ liệu tòa nhà đọc từ tab `Web` của một Google Sheet công khai. Chưa có Sheet thì web dùng `data/mau-bang-hang.csv`.

Trả lời người dùng bằng tiếng Việt, câu ngắn, nêu kết luận trước. Người dùng thường là môi giới không biết code: hướng dẫn thao tác trên giao diện GitHub và Google Sheet, không bắt họ dùng dòng lệnh.

## Trước khi làm

Hỏi rõ những gì chưa có, đừng tự bịa:
- Tên thương hiệu, khẩu hiệu, họ tên và chức danh người phụ trách, số điện thoại, số Zalo.
- Thành phố chính (để đặt tâm bản đồ), các dịch vụ thật sự cung cấp.
- Với từng tòa: giá, doanh thu, pháp lý, hiện trạng. **Không đoán giá, pháp lý hay thông tin căn nhà.** Thiếu thì để trống hoặc ghi "cần kiểm tra".
- Tòa đã có hợp đồng môi giới hoặc ủy quyền của chủ nhà chưa. Chưa có thì không đưa lên web.

## Các việc thường gặp

### 1. Cài đặt lần đầu hoặc đổi thương hiệu
- Người dùng tự làm: tab Actions → "1. Cài đặt website" → điền form. Xem `README.md` của repo, bước 1–3.
- Claude làm trong repo: chạy `THUONG_HIEU="..." DIEN_THOAI="..." GITHUB_REPOSITORY="chu/ten-repo" node cong-cu/cai-dat.js`. Biến hỗ trợ: `THUONG_HIEU, KHAU_HIEU, MO_TA, TEN, CHUC_DANH, DIEN_THOAI, ZALO, GOOGLE_SHEET, DIA_CHI_WEB`. Script sửa `config.js`, tiêu đề và thẻ chia sẻ ở 5 trang, `robots.txt`, `sitemap.xml`. Chạy lại an toàn.
- Dịch vụ, lý do chọn, trích dẫn, màu nhấn, tâm bản đồ: sửa trực tiếp `assets/config.js`.

### 2. Nhập tòa nhà
Đọc `references/du-lieu.md` trước khi nhập. Tóm tắt:
- Mỗi tòa một dòng, tên cột giữ đúng tiêu đề trong file mẫu.
- Chỉ tên đường, không số nhà. Tọa độ là đầu ngõ hoặc đoạn đường, không phải nóc nhà.
- Xuất ra CSV hoặc bảng để người dùng dán vào Google Sheet. Không tự chia sẻ file Sheet hay Drive cho ai.

### 3. Viết mô tả tòa và nội dung trang
Đọc `references/quy-tac.md`. Không từ so sánh tuyệt đối, không hứa lợi nhuận, không lời khen giả của khách. Doanh thu, lợi suất là số hiện tại để tham khảo.

### 4. Ảnh thương hiệu
Đọc `references/anh-thuong-hieu.md`. Chạy `node anh-thuong-hieu/tao-anh.js` (cần Playwright). Sau khi tạo, **mở và xem lại từng ảnh**: chữ có bị cắt, xuống dòng lẻ một chữ, nằm ngoài vùng an toàn không.

### 5. Sửa giao diện hoặc mã
- Sửa `assets/style.css` hoặc `assets/app.js` thì tăng số `?v=` ở cả 5 file HTML, nếu không trình duyệt khách giữ bản cũ.
- Xem thử: `python3 -m http.server` trong thư mục repo, mở `bang-hang.html?demo` và `ban-do.html?demo`. Kiểm tra cả khổ điện thoại (rộng 390 px).
- Thêm cột mới vào Sheet: thêm khóa vào `COT` trong `assets/app.js`, rồi hiển thị ở `toa-nha.html`.

## Không được làm khi chưa được đồng ý
- Push lên nhánh chính, xuất bản web, chia sẻ file Sheet hay Drive, đăng bài lên mạng xã hội.
- Đưa số giấy tờ, số tài khoản, thông tin gia đình chủ nhà hoặc khách vào repo. Repo công khai, ai cũng đọc được lịch sử commit.
- Dùng ảnh có watermark hoặc ảnh chưa rõ quyền sử dụng; ảnh lộ biển hiệu thương hiệu khác hoặc biển số xe trong ảnh thương hiệu.
- Sửa trang Chính sách bảo mật theo hướng thu thêm dữ liệu cá nhân mà không nhắc người dùng hỏi luật sư.
