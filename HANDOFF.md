# BÀN GIAO - Web POS Nón Sơn (repo tp9sach-ops/ketcanhanvien, nhánh main)

## Yêu cầu của người dùng (QUAN TRỌNG)
Làm TRANG WEB BÁN HÀNG (POS) chạy được, giao diện VÀ tính năng y hệt ảnh/video (Odoo POS Nón Sơn, CH06001 CTO Cần Thơ 1). Trang hướng dẫn ở /huongdan. Cần TẤT CẢ sản phẩm + mã + giá của Nón Sơn, lưu vào GAS (Google Sheet).

## Cấu trúc repo
- `index.html` redirect sang `pos.html`. `pos.html`: POS gốc (1 file, localStorage `posNS`, URL GAS ở `gasUrl`).
- `extra.js`: Đổi hàng, Chênh lệch đổi, Xuất HĐĐT; ở cuối nạp `ui2.js`.
- `ui2.js` (MỚI): ghi đè saleView/centerView/search/addP/doClose/confirmClose... Gồm: danh mục 48 mũ từ ảnh nonson.vn (mảng CAT đầu file), màn hình thẻ POS (Lần đóng ca cuối, Số dư tiền mặt, CẬP NHẬT DỮ LIỆU), form ca (SỬA > Trưởng ca / NVBH nhiều mã > LƯU > MỞ CA), ca đang xử lý (Đơn nhận cọc, Đơn trả cọc, Chi phí, tab Thanh toán/Đơn cọc/Chi Phí, kết ca thực tế, chênh lệch), thanh mã nhanh 209000001..., Trung tâm (màn hình chính, menu Tồn kho, bảng điều khiển, Báo cáo > Tồn kho hiện tại có ô gợi ý sản phẩm, nút ĐẨY DANH MỤC LÊN GAS).
- `huongdan/index.html`, `images/`, `video/`, `gas/Code.gs`.

## Dữ liệu sản phẩm
- Mã dùng làm khóa là MÃ WEB (VD BMP-TR143), giá = giá niêm yết; giá khuyến mãi web lưu ở SALE (chỉ hiện trong danh sách chọn). Đây KHÔNG phải mã Odoo (201710073, 203030090...) và chưa có size, tồn thật.
- Mã chưa nhập tồn (S.tr) bán không bị chặn hết hàng; nhập tồn qua Tồn kho > NHẬP SẢN PHẨM TỪ EXCEL (Mã | Tên | Giá | Tồn) thì mã đó thành có theo dõi tồn.
- Người dùng nên xuất Odoo (Tồn kho > Báo cáo > Tồn kho hiện tại > Xuất báo cáo) để có mã nội bộ + size + tồn thật.

## Chưa làm / chưa chắc
1. CHƯA test trên trình duyệt thật và GAS thật (mới chạy thử logic bằng Node với môi trường giả).
2. Các mục menu Tồn kho khác (Tất cả phiếu kho, Kiểm kê, Điều chuyển...) chỉ là trang trống; chỉ làm Tồn kho hiện tại, Dịch chuyển sản phẩm, bảng điều khiển.
3. Mã nhanh 209000001, 211100001, 302010001-4, 302020001 trong ảnh chưa biết tên/giá: bấm sẽ báo chưa có trong danh mục.
4. Logo Nón Sơn đang là chữ, chưa có ảnh logo/ảnh nền. Mật khẩu chiết khấu demo `1234`, GAS chưa có xác thực, HĐĐT chỉ là bản in thử.
5. Video chỉ quay mở ca và phiếu báo cáo ca; chưa có video đóng ca thật.
6. Cuối mỗi phiên: cập nhật file này.

Bật GAS: Sheet > Apps Script > dán gas/Code.gs > Triển khai ứng dụng web > POS bấm ⚙ GAS dán URL /exec. Pages: Settings > Pages > main / root.
