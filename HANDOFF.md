# BÀN GIAO - Web POS Nón Sơn (repo tp9sach-ops/ketcanhanvien, nhánh main)

## Yêu cầu của người dùng (QUAN TRỌNG)
Làm TRANG WEB BÁN HÀNG (POS) chạy được, giao diện VÀ tính năng y hệt ảnh/video (Odoo POS Nón Sơn, CH06001 CTO Cần Thơ 1). Trang hướng dẫn là trang phụ ở /huongdan. Người dùng muốn có TẤT CẢ sản phẩm + mã hàng thật của Nón Sơn, lưu trữ vào GAS (Google Apps Script + Google Sheet).

## Cấu trúc repo
- `index.html` redirect sang `pos.html` (trang chủ = bán hàng). `pos.html`: toàn bộ POS (1 file, localStorage `posNS`, URL GAS lưu ở localStorage `gasUrl`).
- `huongdan/index.html`: trang hướng dẫn. `images/`, `video/`.
- `gas/Code.gs`: backend GAS. Sheet tự tạo: SanPham(Ma,Ten,Gia,Ton), KhachHang(SDT,Ten), DonHang, CaBanHang. API: GET ?action=init (sản phẩm + khách); POST text/plain JSON action = order | session | customer | import.
- Pages: https://tp9sach-ops.github.io/ketcanhanvien/ (Settings > Pages > main / root).

## Cách đưa danh mục SẢN PHẨM THẬT vào
AI KHÔNG có danh mục thật của Nón Sơn (mã nội bộ Odoo như 201710073) và đã KHÔNG bịa. Hiện chỉ có 4 sản phẩm mẫu từ ảnh. Cách nạp đủ:
1. Người dùng xuất danh sách sản phẩm từ Odoo (Trung tâm > Tồn kho > Báo cáo > Tồn kho hiện tại > Tải dữ liệu > Xuất báo cáo) ra Excel, sắp cột: Mã | Tên | Giá bán | Tồn.
2. Trên POS: LINK TRUNG TÂM > Tồn kho > NHẬP SẢN PHẨM TỪ EXCEL, dán vào. Nếu đã kết nối GAS thì tự gửi lên Sheet SanPham; mở lại trang tự tải về từ GAS.
3. Việc của phiên sau nếu người dùng gửi file Excel/CSV: đọc file, chuẩn hóa 4 cột, đưa vào Sheet hoặc dán qua chức năng nhập.

## Cách bật GAS (người dùng làm 1 lần)
Tạo Google Sheet > Tiện ích mở rộng > Apps Script > dán gas/Code.gs > Triển khai > Ứng dụng web (Thực thi bằng Tôi, Ai cũng truy cập) > copy URL /exec > POS bấm nút ⚙ GAS trên thanh tab, dán URL, Lưu. Lưu ý: URL công khai, ai có URL đều gọi được; chưa có xác thực.

## Đã có trong pos.html
Tab LINK BÁN HÀNG/LINK TRUNG TÂM; mở ca (trưởng ca CHT01, NVBH NS00451/NS00452, đếm 11 mệnh giá); bán hàng (nhập mã NV ở ô tìm kiếm + Enter, rồi mã hoặc tên SP; nhiều kết quả thì hiện danh sách chọn); khách hàng; chiết khấu (mật khẩu demo `1234`, hằng PASS); thanh toán (trừ tồn, gửi đơn lên GAS); ghi chú; coupon GIAM50K; xoá; tra cứu đơn; đóng ca (gửi lên GAS); Tồn kho (tải dữ liệu, xuất CSV, nhập sản phẩm).

## Cần làm tiếp
1. CHƯA TEST trên trình duyệt thật cũng như với GAS thật: chạy thử toàn luồng, sửa lỗi.
2. Nạp danh mục thật (xem trên). Cân nhắc thêm cột mã vạch/size/màu, tìm theo mã vạch.
3. Bám giao diện ảnh (logo, ảnh nền, popup), Đổi hàng, Chênh lệch đổi, Xuất HĐĐT.
4. Mật khẩu phòng cam thật; xác thực GAS (token); cân nhắc repo private (ảnh có tên NV, IP nội bộ).
5. Cuối mỗi phiên: cập nhật file này.
