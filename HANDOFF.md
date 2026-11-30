# BÀN GIAO - Web POS Nón Sơn (repo tp9sach-ops/ketcanhanvien, nhánh main)

## Yêu cầu của người dùng (QUAN TRỌNG)
Làm TRANG WEB BÁN HÀNG (POS) chạy được, giao diện VÀ tính năng y hệt ảnh/video (Odoo POS Nón Sơn, CH06001 CTO Cần Thơ 1). Trang hướng dẫn ở /huongdan. Người dùng muốn có TẤT CẢ sản phẩm + mã hàng + giá thật của Nón Sơn, lưu trữ vào GAS (Google Apps Script + Google Sheet).

## Cấu trúc repo
- `index.html` redirect sang `pos.html`. `pos.html`: POS chính (1 file, localStorage `posNS`, URL GAS ở `gasUrl`). `extra.js`: Đổi hàng, Chênh lệch đổi, Xuất HĐĐT, ghi đè hàm addP/qty/pay/doPay/todo của pos.html (nạp sau pos.html). Sửa tính năng mới nên sửa extra.js để đỡ phải viết lại pos.html.
- `huongdan/index.html`: trang hướng dẫn. `images/`, `video/`.
- `gas/Code.gs`: backend GAS (sheet SanPham, KhachHang, DonHang, CaBanHang; GET ?action=init; POST text/plain action = order|session|customer|import).
- Pages: https://tp9sach-ops.github.io/ketcanhanvien/ (Settings > Pages > main / root).

## DANH MỤC SẢN PHẨM THẬT — CHƯA NẠP ĐƯỢC
- AI không truy cập được nonson.vn (web_fetch bị ROBOTS_UNREACHABLE; bash không có mạng tới nonson.vn). Kết quả tìm kiếm chỉ cho mã mẫu mã website (ví dụ NS008BTG-VG256-L), KHÔNG có giá và KHÔNG phải mã nội bộ Odoo (201710073). Không tự bịa giá/mã.
- Cách đúng: người dùng xuất từ Odoo (Trung tâm > Tồn kho > Báo cáo > Tồn kho hiện tại > Tải dữ liệu > Xuất báo cáo) ra Excel: Mã | Tên | Giá bán | Tồn; dán vào POS (Tồn kho > NHẬP SẢN PHẨM TỪ EXCEL) hoặc gửi file cho AI chuẩn hóa.

## Bật GAS (người dùng làm 1 lần)
Tạo Google Sheet > Apps Script > dán gas/Code.gs > Triển khai ứng dụng web (Thực thi bằng Tôi, Ai cũng truy cập) > copy URL /exec > POS bấm ⚙ GAS, dán, Lưu. URL công khai, chưa có xác thực.

## Đã có
Mở ca, đếm tiền 11 mệnh giá, bán hàng (tìm mã/tên, danh sách chọn), khách hàng, chiết khấu (mật khẩu demo `1234`), thanh toán, ghi chú, coupon GIAM50K, xoá, tra cứu đơn, đóng ca, Tồn kho (tải, xuất CSV, nhập), đồng bộ GAS (đơn/ca/khách/sản phẩm).
Mới (extra.js): Đổi hàng (chọn đơn cũ, chọn hàng trả => dòng SL âm, chống trả trùng; chọn hàng mới; thanh toán hoặc hoàn tiền nếu tổng âm; tồn kho tự cộng lại), Chênh lệch đổi (trả thêm/hoàn lại), Xuất HĐĐT (biểu mẫu in bản xem trước, KHÔNG phát hành thật; ghi S.einv local). Muốn hóa đơn thật phải tích hợp nhà cung cấp HĐĐT (VNPT/Viettel/MISA...).

## Cần làm tiếp
1. CHƯA TEST trên trình duyệt thật và GAS thật: chạy toàn luồng (mở ca > bán > chiết khấu > thanh toán > đổi hàng > HĐĐT > tồn kho > đóng ca), sửa lỗi. Đơn đổi/trả chưa được đánh dấu riêng trên GAS (chỉ là đơn tổng âm).
2. Nạp danh mục thật từ Odoo.
3. Bám giao diện ảnh (logo, ảnh nền home, popup), mật khẩu phòng cam thật, xác thực GAS, cân nhắc repo private.
4. Cuối mỗi phiên: cập nhật file này.
