# BÀN GIAO - Web POS Nón Sơn (repo tp9sach-ops/ketcanhanvien, nhánh main)

## Yêu cầu của người dùng (QUAN TRỌNG)
Làm TRANG WEB BÁN HÀNG (POS) chạy được, giao diện VÀ tính năng y hệt ảnh/video (Odoo POS Nón Sơn, CH06001 CTO Cần Thơ 1). KHÔNG phải trang hướng dẫn. Người dùng đã bị nhầm vì index.html từng là trang hướng dẫn; giờ index.html chỉ chuyển sang pos.html.

## Hiện trạng
- `pos.html`: toàn bộ POS (HTML+CSS+JS 1 file, lưu localStorage key `posNS`). `index.html` redirect sang pos.html. Trang hướng dẫn cũ nằm trong lịch sử git (commit 605f1d6).
- Link sau khi bật GitHub Pages (Settings > Pages > main / root): https://tp9sach-ops.github.io/ketcanhanvien/
- Chưa chạy thử trên trình duyệt thật. Ảnh/video gốc chỉ có trong phiên cũ; xin người dùng gửi lại nếu cần bám giao diện.

## Đã có
Tab LINK BÁN HÀNG/LINK TRUNG TÂM; mở ca (trưởng ca CHT01, NVBH NS00451/NS00452, đếm 11 mệnh giá); bán hàng (B1 nhập mã NV ở ô tìm kiếm + Enter, rồi mã SP 201710073, 203030090/91/92); khách hàng (tìm SĐT, tạo mới); chiết khấu (người có quyền > mật khẩu phòng cam demo `1234` hằng PASS > sản phẩm/đơn > %/tiền/giá cứng > lý do); thanh toán; ghi chú; coupon GIAM50K; xoá; tra cứu đơn; đóng ca (chênh lệch); Tồn kho (tải dữ liệu, xuất CSV).

## Cần làm tiếp (theo thứ tự)
1. Mở pos.html chạy thử toàn luồng, sửa lỗi.
2. Bám giao diện ảnh: logo Nón Sơn, màn home ảnh nền cửa hàng + nút POS, thanh trạng thái ca, màu tím Odoo, thanh hành động dưới, popup giống ảnh, màn Trung tâm (menu Tồn kho, Báo cáo > Tồn kho hiện tại).
3. Làm Đổi hàng, Chênh lệch đổi, Xuất HĐĐT (hiện chỉ báo 'chưa làm').
4. Mật khẩu phòng cam thật; cân nhắc repo private (ảnh có tên NV, IP nội bộ).
5. Cuối mỗi phiên: cập nhật file này.
