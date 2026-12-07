# Ảnh thương hiệu: dùng ở đâu, kích thước nào

Tất cả ảnh được vẽ từ `mau.html` với tên, khẩu hiệu, số điện thoại, dịch vụ trong `assets/config.js`.
Chạy **Actions → 2. Tạo ảnh thương hiệu** sau mỗi lần sửa `config.js`.

| File | Kích thước | Dùng cho | Lưu ý vùng an toàn |
|---|---|---|---|
| `assets/img/og/trang-chu.jpg`, `bang-hang.jpg`, `ban-do.jpg` | 2400×1260 | Ảnh hiện ra khi dán link web vào Facebook, Zalo, Messenger | Web tự dùng, không cần tải lên đâu |
| `ket-qua/fb-bia-sang.png`, `fb-bia-toi.png` | 2048×1154 | Ảnh bìa trang cá nhân hoặc Fanpage Facebook | Trên điện thoại, ảnh đại diện che phần giữa nửa dưới. Chữ đã đặt ở dải trên (y khoảng 160–425 trên khung 1640×924) |
| `ket-qua/zalo-zstyle-sang.png`, `zalo-zstyle-toi.png` | 1080×2340 | Ảnh bìa Zalo cá nhân kiểu zStyle (hiện toàn màn hình) | Chữ ở dải y 470–1040, tránh thanh trạng thái phía trên và nút phía dưới |
| `ket-qua/zalo-oa-bia.png` | 1280×720 | Ảnh bìa Zalo Official Account | Giữ chữ cách mép 9% |
| `ket-qua/logo-sang.png`, `logo-toi.png` | 1080×1080 | Ảnh đại diện Facebook, Zalo, TikTok | Các nền tảng cắt tròn; chữ đã thu vào giữa |
| `ket-qua/bai-dang-1.png` … `bai-dang-4.png` | 1638×2048 (4:5) | Bài giới thiệu dạng nhiều ảnh trên Facebook | Đăng theo thứ tự 1 → 4 |

## Vì sao ảnh nét

- Ảnh được vẽ ở mật độ điểm ảnh cao hơn kích thước hiển thị, rồi xuất đúng cỡ nền tảng khuyến nghị. Facebook nén ít hơn với ảnh bìa 2048 px và ảnh bài 4:5 rộng trên 1440 px.
- Tải ảnh **PNG** lên, không chụp màn hình lại.
- Font tiêu đề Bodoni Moda dùng cỡ quang học nhỏ (`opsz 11`) để nét mảnh dày hơn, đọc rõ khi Facebook thu nhỏ.

## Đổi kiểu chữ, màu

- Màu nhấn (dấu chấm sau tên, ô số điện thoại): `mauNhan` trong `assets/config.js`. Chỉ một màu.
- Nền sáng và nền tối: mỗi mẫu bìa và logo có cả hai bản. Chọn bản hợp với ảnh đại diện của anh chị.
- Muốn đổi bố cục: sửa phần CSS trong `mau.html`. Mở `mau.html?loai=fb-bia&nen=toi` trong trình duyệt để xem trước.
