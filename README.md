# Mẫu website bảng hàng bất động sản có bản đồ

Website tĩnh, miễn phí, chạy trên GitHub Pages. Không cần biết code, không cần máy chủ.

- **Trang giới thiệu:** thương hiệu, dịch vụ, lý do chọn, người phụ trách, nút gọi và Zalo.
- **Bảng hàng:** thẻ từng tòa, lọc theo khu vực, loại hình và giá, kèm bảng so sánh lợi suất.
- **Bản đồ:** mỗi tòa một điểm ở vị trí gần đúng; bấm vào điểm để xem ảnh, giá và lợi suất.
- **Chi tiết tòa:** bộ ảnh vuốt được, thông số, doanh thu thuê, lợi suất gộp.
- **Bộ ảnh thương hiệu:** ảnh chia sẻ link, bìa Facebook, bìa Zalo (OA và zStyle), logo, 4 ảnh bài đăng, đúng kích thước từng nền tảng.

Dữ liệu tòa nhà nằm trong **Google Sheet** của anh chị. Sửa Sheet là web tự cập nhật, không phải sửa web.

---

## Bắt đầu trong khoảng 15 phút

Anh chị cần một tài khoản GitHub (miễn phí, đăng ký tại github.com) và một tài khoản Google.

### Bước 1. Tạo website từ mẫu

1. Bấm nút xanh **Use this template** ở đầu trang này, chọn **Create a new repository**.
2. **Repository name:** đặt tên ngắn, không dấu, ví dụ `bang-hang`.
   - Muốn địa chỉ gọn dạng `tentaikhoan.github.io`, đặt tên đúng là `tentaikhoan.github.io`, với `tentaikhoan` là tên tài khoản GitHub của anh chị.
3. Chọn **Public**, bấm **Create repository**.

### Bước 2. Bật trang web

1. Trong repo vừa tạo, vào **Settings**, chọn **Pages** ở cột trái.
2. Mục **Source**, chọn **GitHub Actions**. Không cần bấm gì thêm.

### Bước 3. Điền thông tin của anh chị

1. Vào tab **Actions**. Nếu GitHub hỏi, bấm **I understand my workflows, go ahead and enable them**.
2. Chọn **1. Cài đặt website** ở cột trái, bấm **Run workflow**.
3. Điền tên thương hiệu, khẩu hiệu, họ tên, số điện thoại. Ô nào chưa có thì để trống.
4. Bấm **Run workflow** màu xanh.
5. Chờ khoảng 2–3 phút, đến khi cả **1. Cài đặt website** và **3. Xuất bản web** có dấu tích xanh.

Địa chỉ web nằm ở **Settings → Pages**, dạng `https://tentaikhoan.github.io/bang-hang/`.

Lúc này web đang hiện **dữ liệu minh họa**. Bước 4 thay bằng hàng thật.

### Bước 4. Nối bảng hàng Google Sheet

1. Tạo một Google Sheet mới, đặt tên ví dụ "Bảng hàng web (công khai)".
2. Đổi tên tab dưới cùng thành đúng chữ `Web`.
3. Tải file [data/mau-bang-hang.csv](data/mau-bang-hang.csv) về máy: mở file, bấm biểu tượng tải xuống.
4. Trong Google Sheet, chọn **Tệp → Nhập → Tải lên**, chọn file vừa tải. Mục "Vị trí nhập", chọn **Thay thế trang tính hiện tại**.
5. Xóa các dòng minh họa (MH01…MH08) và nhập tòa thật. **Giữ nguyên dòng tiêu đề.**
6. Bấm **Chia sẻ**. Mục "Quyền truy cập chung", chọn **Bất kỳ ai có đường liên kết**, vai trò **Người xem**. Sao chép đường liên kết.
7. Chạy lại **1. Cài đặt website** (bước 3), chỉ dán link vào ô **Link Google Sheet**.

> **Quan trọng:** ai có link đều xem được **mọi tab** trong file này. Đừng để giỏ hàng nội bộ, phí môi giới, số nhà hay thông tin chủ nhà trong cùng file. Dùng một file riêng chỉ chứa những gì được phép công khai.

### Bước 5. Thay ảnh và nội dung trang giới thiệu

- **Ảnh:** vào thư mục `assets/img/gioi-thieu`. Bấm **Add file → Upload files**, kéo ảnh của anh chị vào với **đúng tên cũ**: `hero.jpg`, `anh-1.jpg` … `anh-4.jpg`. Bấm **Commit changes**.
  - Ảnh dọc, tỉ lệ khoảng 3:4.
  - Chỉ dùng ảnh anh chị có quyền sử dụng: tự chụp, có hợp đồng môi giới với chủ nhà, hoặc ảnh có giấy phép. Không dùng ảnh có watermark của bên khác.
- **Ảnh chân dung:** tải ảnh vuông lên cùng thư mục với tên `nguoi-phu-trach.jpg`, rồi làm bước dưới.
- **Dịch vụ, lý do chọn, câu trích dẫn, màu nhấn:** mở file `assets/config.js` và bấm biểu tượng bút chì để sửa.
  - Để hiện ảnh chân dung, đổi `coAnh: false` thành `coAnh: true`.
  - Sửa xong bấm **Commit changes**. Khoảng 1 phút sau web cập nhật.

### Bước 6. Tạo ảnh thương hiệu

Bước 3 đã tạo ảnh theo tên và số điện thoại vừa điền. Nếu sửa `config.js` sau đó, chạy **Actions → 2. Tạo ảnh thương hiệu → Run workflow**.

Ảnh nằm ở hai nơi:
- Thư mục [anh-thuong-hieu/ket-qua](anh-thuong-hieu/ket-qua): mở từng ảnh, bấm tải xuống.
- Cuối trang của lần chạy trong tab Actions, mục **Artifacts**: tải một file zip chứa toàn bộ ảnh.

Dùng ảnh nào ở đâu, xem [anh-thuong-hieu/KICH-THUOC.md](anh-thuong-hieu/KICH-THUOC.md).

---

## Nhập dữ liệu tòa nhà

Mỗi dòng là một tòa. Tên cột phải giữ đúng như file mẫu; thứ tự cột không quan trọng.

| Cột | Cách nhập |
|---|---|
| Mã SP | Mã ngắn, không trùng, ví dụ `CG01`. Dùng trong đường link: `toa-nha.html?ma=CG01` |
| Tên đường (công khai trên web) | Chỉ tên đường. **Không ghi số nhà** |
| Khu vực (quận cũ) | Dùng để lọc và gom nhóm trên bản đồ |
| Giá bán (tỷ) | Số, ví dụ `28` hoặc `28,5` |
| Doanh thu thuê hiện tại (tr/tháng) | Số. Web tự tính lợi suất gộp nếu cột "Lợi suất gộp/năm" để trống |
| Cho thuê khoán (tr/tháng) | Nếu có khách thuê nguyên tòa. Web hiện thêm một ô dòng tiền |
| Trạng thái | `Đang chào`, `Đã bán`, `Đã cho thuê` hoặc `Tạm dừng`. Tòa không còn chào bị ẩn khỏi bản đồ |
| Ngày cập nhật | `dd/mm/yyyy` |
| Ảnh đại diện (link Drive, để công khai) | Link chia sẻ của một file ảnh trên Google Drive. File ảnh phải để "Bất kỳ ai có đường liên kết" |
| Ảnh khác (web) | Thêm link ảnh Drive, mỗi link một dòng trong cùng ô (Ctrl/Cmd + Enter để xuống dòng) |
| Vĩ độ (gần đúng, web), Kinh độ (gần đúng, web) | Tọa độ để hiện trên bản đồ. Cách lấy ở mục dưới |
| Mô tả ngắn (web) | Vài dòng tổng quan, xuống dòng được |

Các cột còn lại (diện tích, mặt tiền, số tầng, số phòng, pháp lý, hiện trạng…) có thì điền, không có thì để trống.

### Lấy tọa độ gần đúng

1. Mở Google Maps, tìm **đầu ngõ hoặc một đoạn đường gần tòa**, không phải đúng nóc nhà.
2. Bấm chuột phải vào điểm đó. Dòng đầu tiên là tọa độ, ví dụ `21.0352, 105.7960`; bấm vào để sao chép.
3. Số trước dán vào cột Vĩ độ, số sau dán vào cột Kinh độ.

Trên điện thoại: chạm giữ vào bản đồ để thả ghim, tọa độ hiện ở ô tìm kiếm.

Tòa không có tọa độ vẫn hiện ở bảng hàng, chỉ không hiện trên bản đồ.

---

## Quy tắc nội dung

- Chỉ đăng tòa đã có **hợp đồng môi giới hoặc văn bản ủy quyền** của chủ nhà.
- Không ghi số nhà, không đăng ảnh sổ hoặc giấy tờ pháp lý. Vị trí trên bản đồ chỉ để gần đúng.
- Không dùng từ so sánh tuyệt đối ("số 1", "tốt nhất", "rẻ nhất"), không hứa lợi nhuận. Doanh thu và lợi suất là số hiện tại để tham khảo.
- Không đăng nhận xét hay lời khen của khách khi khách chưa đồng ý, và không tự viết thay khách.
- Trang **Chính sách bảo mật** dẫn Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 và Nghị định 356/2025/NĐ-CP. Kiểm tra lại văn bản hiện hành trên vbpl.vn trước khi đăng. Nếu thêm biểu mẫu thu thông tin khách, phải sửa trang này theo; nên hỏi luật sư.

## Khi có lỗi

| Hiện tượng | Cách xử lý |
|---|---|
| Web báo "Chưa tải được bảng hàng" | Kiểm tra Sheet đã chia sẻ "Bất kỳ ai có đường liên kết", và tab tên đúng `Web` |
| Ảnh tòa không hiện | Mở file ảnh trên Drive, chia sẻ "Bất kỳ ai có đường liên kết". Link phải là link file ảnh, không phải link thư mục |
| Tòa không hiện trên bản đồ | Thiếu tọa độ, dán ngược vĩ độ và kinh độ, hoặc trạng thái là "Đã bán", "Đã cho thuê", "Tạm dừng" |
| Bước 3 báo đỏ | Bấm vào lần chạy để xem bước nào lỗi. Thường do chưa bật Actions, hoặc **Settings → Actions → General → Workflow permissions** đang khóa. Chọn **Read and write permissions** |
| Chia sẻ link lên Facebook vẫn hiện ảnh cũ | Vào [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/), dán link, bấm **Scrape Again** |
| Sửa xong web chưa đổi | Chờ 1–2 phút, tải lại trang. Trên điện thoại có thể cần mở tab ẩn danh |

## Nhờ Claude làm giúp

Thư mục [`skill/`](skill) chứa một skill cho Claude: nhờ Claude đổi thương hiệu, nhập hàng từ danh sách, lấy tọa độ gần đúng, viết mô tả tòa theo quy tắc trên, hoặc chỉnh mẫu ảnh. Cách cài xem [skill/README.md](skill/README.md).

## Thành phần và giấy phép

- Mã nguồn mẫu: giấy phép MIT, xem [LICENSE](LICENSE).
- Bản đồ: [Leaflet](https://leafletjs.com) (BSD-2). Nền bản đồ Esri World Topo, tự chuyển sang OpenStreetMap khi Esri lỗi. **Giữ nguyên dòng ghi nguồn ở góc bản đồ.** Nếu dùng cho kinh doanh với lượng truy cập lớn, đọc lại điều khoản của Esri và OpenStreetMap.
- Font chữ: Be Vietnam Pro, Bodoni Moda, Noto Serif theo giấy phép SIL Open Font License 1.1.
- Mẫu web phát triển từ website của [Minh Trí Group](https://batdongsandongtien.github.io/). Dòng ghi nguồn ở chân trang ẩn được bằng cách đặt `ghiNguon: false` trong `assets/config.js`.
