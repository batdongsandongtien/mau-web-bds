# Ảnh thương hiệu

Mẫu: `anh-thuong-hieu/mau.html?loai=<mẫu>&nen=sang|toi`. Script: `node anh-thuong-hieu/tao-anh.js`.

| Mẫu | Khung vẽ | Xuất | Ghi chú |
|---|---|---|---|
| og-trang-chu, og-bang-hang, og-ban-do | 1200×630 ×2 | 2400×1260 JPG vào `assets/img/og/` | Thẻ `og:image` trong HTML trỏ tới đây. Đổi ảnh xong nhắc người dùng chạy Facebook Sharing Debugger → Scrape Again |
| fb-bia | 1640×924 ×1.249 | 2048×1154 PNG | Ảnh đại diện che giữa nửa dưới trên điện thoại; phần nhìn thấy khoảng 1.51:1. Chữ chỉ đặt trong dải y 160–425 |
| zalo-zstyle | 1080×2340 | PNG | zStyle hiện bìa toàn màn hình. Chữ trong dải y 470–1040 |
| zalo-oa-bia | 1280×720 | PNG | |
| logo | 1080×1080 | PNG | Bị cắt tròn; giữ chữ trong vòng tròn nội tiếp |
| bai-dang-1..4 | 1080×1350 ×1.517 | 1638×2048 PNG | Bài nhiều ảnh 4:5 |

## Bài học khi làm ảnh
- Ảnh mờ khi đăng thường do xuất đúng 1× rồi bị nền tảng nén. Vẽ ở mật độ cao (×2) rồi xuất cỡ lớn; tải lên PNG.
- Bodoni Moda ở cỡ lớn có nét mảnh rất mảnh, thu nhỏ trên điện thoại khó đọc. Dùng `font-optical-sizing:none; font-variation-settings:"opsz" 11` và độ đậm 500–600. Font tải dạng biến thiên: `family=Bodoni+Moda:opsz,wght@6..96,400..900`.
- Dòng chữ nhỏ viết hoa (eyebrow) dễ xuống dòng lẻ một chữ: đặt `white-space:nowrap` và giảm cỡ.
- Tiêu đề hai dòng: tránh tách cụm từ ("bao / nhiêu"); đổi câu thay vì ép xuống dòng.
- Mẫu tự thu nhỏ tiêu đề khi tên thương hiệu dài (`vuaKhung()`), nhưng vẫn phải xem lại bằng mắt.
- Mỗi ảnh chỉ một điểm nhấn màu (`mauNhan`), còn lại tông trung tính.
- Ảnh chân dung làm avatar: cắt vuông, mặt nằm giữa trên, giảm bão hòa nhẹ; bỏ vật thể gây chú ý (thuốc lá, dấu ngày giờ trên ảnh).

## Kiểm tra sau khi tạo
1. Mở từng ảnh, xem ở cỡ nhỏ như trên điện thoại.
2. Bìa Facebook: đặt thử vòng tròn avatar ở giữa cạnh dưới, xem có che chữ không.
3. zStyle: chữ không chạm thanh trạng thái phía trên.
4. Không có số giấy tờ, số tài khoản, biển số xe, biển hiệu thương hiệu khác.
