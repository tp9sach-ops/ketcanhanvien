# BÀN GIAO - Web POS Nón Sơn (repo tp9sach-ops/ketcanhanvien)

## Yêu cầu của người dùng
Làm TRANG WEB BÁN HÀNG (POS) chạy được, giao diện + chức năng y hệt ảnh/video (không phải trang hiển thị hướng dẫn), đưa lên GitHub nhánh `main`.

## Hiện trạng
- `index.html`: trang HƯỚNG DẪN cũ (làm nhầm ở phiên trước, giữ lại để tham khảo; có thể đổi tên thành `huongdan.html`).
- `pos.html`: web POS 1 file (HTML+CSS+JS, lưu localStorage key `posNS`). Chạy tại `https://tp9sach-ops.github.io/ketcanhanvien/pos.html` sau khi bật GitHub Pages (Settings > Pages > main / root).
- Phiên trước làm bản đầy đủ hơn (app/core.js, center.js, Playwright) nhưng container bị reset trước khi push nên MẤT; `pos.html` là bản dựng lại gọn.

## Đã có trong pos.html
- Tab LINK BÁN HÀNG / LINK TRUNG TÂM.
- Mở ca: Trưởng ca + NVBH (mã CHT01, NS00451, NS00452), đếm tiền 11 mệnh giá (6.996.000 => 6996 tờ 1.000đ), XÁC NHẬN => trạng thái Đang xử lý; TIẾP TỤC BÁN / ĐÓNG CA BÁN HÀNG (đếm thực tế, chênh lệch).
- Bán hàng: B1 nhập mã NV ở ô Tìm kiếm + Enter, rồi nhập mã SP (201710073, 203030090/91/92); +/-; giỏ hàng; Tổng/Giảm giá/Thành tiền.
- Khách hàng: tìm SĐT + Enter, không có thì tạo mới (tên + SĐT) và lưu.
- Chiết khấu: Chọn người có quyền (Khu vực Tây Nam Bộ) > mật khẩu phòng cam (demo `1234`, hằng `PASS`) > trên SP/toàn đơn > % / tiền mặt / giá cứng > lý do. 750.000 giảm 10% = 675.000.
- Thanh toán (tiền mặt/CK, trừ tồn kho, cộng tiền ca), Ghi chú, Coupon (thử GIAM50K), Xoá, Tra cứu đơn hàng.
- Trung tâm > Tồn kho > Báo cáo tồn kho hiện tại: chọn kho, sản phẩm, Tải dữ liệu, Xuất báo cáo (CSV).

## CHƯA làm / cần làm tiếp
1. Chưa chạy thử trên trình duyệt thật (phiên này không có container cũ để test). Việc đầu tiên: mở pos.html, chạy luồng mở ca > bán > chiết khấu > thanh toán > tồn kho > đóng ca, sửa lỗi.
2. Đổi hàng, Chênh lệch đổi, Xuất HĐĐT: mới báo 'chưa làm'.
3. Giao diện chưa bám sát ảnh 100% (logo Nón Sơn, ảnh nền cửa hàng, màn hình home có nút POS, cột trạng thái, popup chi tiết).
4. Mật khẩu phòng cam thật do phòng cam cấp; hiện hard-code demo, cần thay hoặc kiểm tra phía server.
5. Bật GitHub Pages. Ảnh trong repo có tên nhân viên + IP nội bộ: cân nhắc repo private.
6. Xem lại 2 video để đối chiếu thêm các bước (ảnh nằm trong /mnt/user-data/uploads của phiên cũ).
