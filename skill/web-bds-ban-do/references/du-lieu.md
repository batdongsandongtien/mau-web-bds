# Dữ liệu bảng hàng

## Nguồn
- Google Sheet, tab tên đúng `Web`. Chia sẻ "Bất kỳ ai có đường liên kết: Người xem".
- Web đọc qua `https://docs.google.com/spreadsheets/d/<ID>/gviz/tq?tqx=out:csv&sheet=Web`.
- Ai có link đọc được **mọi tab** trong file. Giỏ hàng nội bộ (số nhà, phí môi giới, đầu chủ, ghi chú, link hồ sơ) phải ở file khác.
  - Cách hay dùng: file nội bộ có cột tick "Đăng web".
  - File công khai lấy các dòng đã tick bằng `IMPORTRANGE` kèm `QUERY`, và chỉ lấy những cột được phép công khai.

## Cột (tiêu đề phải đúng từng chữ)
| Cột | Kiểu | Ghi chú |
|---|---|---|
| Mã SP | chữ | Duy nhất. Gợi ý: viết tắt khu vực + số, `CG01`, `DD03` |
| Loại hình | chữ | Tòa CHDV cho thuê, Tòa văn phòng cho thuê, Nhà mặt phố, Đất xây tòa CHDV… |
| Hình thức | chữ | Bán / Cho thuê |
| Tên đường (công khai trên web) | chữ | Không số nhà |
| Phường (mới) | chữ | |
| Khu vực (quận cũ) | chữ | Dùng để lọc, gom nhóm trên bản đồ |
| Diện tích đất (m²), Mặt tiền (m), Số tầng, DT sử dụng (m²), DT xây dựng (m²) | số | |
| Số phòng / căn | số hoặc chữ | "16" hoặc "9 sàn" |
| Đường / ngõ | chữ | Ngõ ô tô, Mặt phố… |
| Pháp lý | chữ | Ghi đúng hiện trạng; chưa rõ thì "cần kiểm tra" |
| Giá bán (tỷ) | số | Nhận `28`, `28,5`, `28.5` |
| Giá cho thuê (tr/tháng) | số | Với hàng cho thuê |
| Đơn giá bán (tr/m²) | số | Trống thì web tự tính = giá / diện tích đất |
| Doanh thu thuê hiện tại (tr/tháng) | số | |
| Lợi suất gộp/năm | % | Trống thì web tự tính = doanh thu × 12 / giá |
| Cho thuê khoán (tr/tháng) | số | Có thì web hiện thêm ô "Cho thuê khoán" |
| Trạng thái | chữ | Đang chào / Đã bán / Đã cho thuê / Tạm dừng. Ba trạng thái sau bị ẩn khỏi bản đồ và xếp cuối bảng hàng |
| Ngày cập nhật | dd/mm/yyyy | Bảng hàng hiện ngày mới nhất |
| Hiện trạng | chữ | Đang vận hành, Đất trống… |
| Mô tả ngắn (web) | chữ | Xuống dòng được |
| Ảnh đại diện (link Drive, để công khai) | link | Link file ảnh Drive, không phải thư mục |
| Ảnh khác (web) | link | Nhiều link, mỗi link một dòng |
| Mã cũ | chữ | Link cũ theo mã cũ vẫn mở được |
| Vĩ độ (gần đúng, web), Kinh độ (gần đúng, web) | số | Xem dưới |

## Tọa độ gần đúng
- Lấy ở đầu ngõ hoặc đoạn đường, không đúng nóc nhà. Mục đích là người xem biết khu vực, không tìm ra căn nhà khi chưa liên hệ.
- Google Maps: chuột phải → bấm dòng tọa độ để sao chép, dạng `21.0352, 105.7960`. Số đầu là vĩ độ.
- Nếu tự tra theo tên đường (ví dụ bằng Nominatim của OpenStreetMap), chỉ tra cấp đường và phường, ghi rõ là gần đúng, và nhờ người dùng kiểm tra lại.
- Việt Nam: vĩ độ khoảng 8–23.5, kinh độ khoảng 102–110. Nằm ngoài khoảng này thường là dán ngược.

## Ảnh từ Google Drive
- Web đổi link Drive thành `https://drive.google.com/thumbnail?id=<ID>&sz=w1600`.
- File ảnh phải để "Bất kỳ ai có đường liên kết".
- Không đăng ảnh sổ, giấy tờ pháp lý, hợp đồng; không lộ số giấy tờ hay tên chủ nhà.
