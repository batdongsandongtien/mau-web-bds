# Skill cho Claude: web bảng hàng bất động sản có bản đồ

Skill này giúp Claude hiểu repo mẫu: đổi thương hiệu, nhập tòa nhà từ danh sách, lấy tọa độ gần đúng, viết mô tả đúng quy tắc, tạo và kiểm tra ảnh thương hiệu.

## Cài vào ứng dụng Claude (claude.ai, máy tính, điện thoại)
1. Tải file [web-bds-ban-do.zip](web-bds-ban-do.zip): mở file, bấm nút tải xuống.
2. Trong Claude, mở phần cài đặt **Skills** (thường ở Settings → Capabilities, hoặc Customize → Skills), bấm thêm skill và chọn file zip vừa tải.
3. Bật skill. Từ đó, khi anh chị nhờ "nhập tòa này vào bảng hàng" hay "làm ảnh bìa Zalo", Claude tự dùng skill.

Vị trí mục Skills có thể khác tùy phiên bản ứng dụng và gói tài khoản. Không thấy mục này thì mở trang trợ giúp của Claude để kiểm tra.

## Cài vào Claude Code
Chép thư mục `web-bds-ban-do` vào `.claude/skills/` trong repo website của anh chị (hoặc `~/.claude/skills/` để dùng cho mọi dự án).

## Sửa skill
Sửa file trong thư mục `web-bds-ban-do/`, rồi tạo lại file zip:

```
cd skill && rm -f web-bds-ban-do.zip && zip -r web-bds-ban-do.zip web-bds-ban-do
```
