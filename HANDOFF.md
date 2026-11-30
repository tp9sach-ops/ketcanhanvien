# BÀN GIAO - Web POS Nón Sơn (repo tp9sach-ops/ketcanhanvien, nhánh main)

## Yêu cầu của người dùng (QUAN TRỌNG)
Làm TRANG WEB BÁN HÀNG (POS) chạy được, giao diện VÀ tính năng y hệt ảnh/video (Odoo POS Nón Sơn, CH06001 CTO Cần Thơ 1). Trang hướng dẫn là trang phụ, phải nằm ở đường dẫn /huongdan.

## Cấu trúc repo
- `index.html`: redirect sang `pos.html` (trang chủ = bán hàng).
- `pos.html`: toàn bộ POS (HTML+CSS+JS 1 file, localStorage key `posNS`).
- `huongdan/index.html`: trang HƯỚNG DẪN (khôi phục từ commit 605f1d6, đường dẫn ảnh/video đổi thành ../images, ../video). Link: https://tp9sach-ops.github.io/ketcanhanvien/huongdan/
- `images/` (18 ảnh), `video/` (mo-ca.mp4, mo-ca-2.mp4), `README.md`.
- Bật GitHub Pages: Settings > Pages > main / root. Trang bán hàng: https://tp9sach-ops.github.io/ketcanhanvien/

## Đã có trong pos.html
Tab LINK BÁN HÀNG/LINK TRUNG TÂM; mở ca (trưởng ca CHT01, NVBH NS00451/NS00452, đếm 11 mệnh giá); bán hàng (nhập mã NV ở ô tìm kiếm + Enter, rồi mã SP 201710073, 203030090/91/92); khách hàng; chiết khấu (mật khẩu demo `1234`, hằng PASS); thanh toán; ghi chú; coupon GIAM50K; xoá; tra cứu đơn; đóng ca; Tồn kho (tải dữ liệu, xuất CSV).

## Cần làm tiếp (theo thứ tự)
1. Chạy thử pos.html trên trình duyệt thật (chưa từng test), sửa lỗi; kiểm tra /huongdan hiển ảnh/video đúng.
2. Bám giao diện ảnh: logo Nón Sơn, home ảnh nền cửa hàng + nút POS, thanh trạng thái ca, màu tím Odoo, popup giống ảnh, màn Trung tâm. Cần người dùng gửi lại ảnh (có trong /images của repo, dùng luôn được).
3. Làm Đổi hàng, Chênh lệch đổi, Xuất HĐĐT (hiện chỉ báo 'chưa làm').
4. Mật khẩu phòng cam thật; cân nhắc repo private (ảnh có tên NV, IP nội bộ).
5. Cuối mỗi phiên: cập nhật file này.
