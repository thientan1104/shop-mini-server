# Lab 6 – API iMeoShop trên MySQL

## Chạy bài

1. Bật MySQL trong XAMPP. Trong phpMyAdmin, nhập `database/schema.sql` và `database/seed.sql` một lần để tạo CSDL mới `imeoshop`. Có 5 bảng, 4 danh mục và 32 sản phẩm mẫu. Các tệp SQL dùng cho CSDL mới.
2. Trong `shop-mini-server`, chạy `npm ci` nếu cần, tạo `.env` từ `.env.example` và điền đúng thông tin MySQL. Chạy `npm run dev` và kiểm tra terminal hiện `Đã kết nối MySQL: imeoshop`. API dùng cổng 4000.
3. Trong `shop-mini-client`, chạy `npm ci` nếu cần, sau đó `npm run dev`. Mở địa chỉ Vite in trong terminal. Trang danh sách và chi tiết lấy giá, tồn kho và cấu hình từ API. Giỏ hàng dùng API để lấy dữ liệu mới, gửi đơn và hiện mã đơn sau khi đặt thành công.

## Kiểm thử và minh chứng

Dùng `requests.http` trong VS Code. Chụp trực tiếp từng request cạnh response và dán link commit khi nộp.

| Hình | Kiểm tra | Kết quả với dữ liệu mẫu |
|---|---|---|
| 1 | Danh sách theo giá tăng, 4 sản phẩm/trang | `200 OK`, `total: 32`, `page: 1`, `totalPages: 8` |
| 2 | Tên một ký tự, giá âm và thiếu danh mục | `400 Bad Request`, 3 lỗi `name`, `price`, `categoryId` |
| 3 | Đặt 2 iPhone 16 và 1 iPad | `201 Created`, tổng 59.997.000 đồng, tồn kho giảm 2 và 1 |
| 4 | Đặt 50 iPhone Air | `409 Conflict`, iPhone Air chỉ còn 5 sản phẩm |

Đối chiếu dữ liệu trong bảng `orders`, `order_items` và cột `products.stock`. Với bài tập 1–3, lọc đơn `pending`, đổi trạng thái và hủy. Gửi hủy lần hai để kiểm tra số lượng chỉ hoàn một lần.

## Đề tài shop đồ chơi – Bài tập 4

- Nhập `final-project/schema.sql`, `final-project/seed.sql` vào CSDL mới `toy_shop`.
- Chạy `npm run dev:toy` từ thư mục gốc và kiểm thử bằng `final-project/requests.http`. API mặc định ở cổng 4001.
- Để tạo quản trị viên cục bộ, đặt `TOY_ADMIN_EMAIL` và `TOY_ADMIN_PASSWORD` trong phiên terminal, chạy `npm run toy:admin`, rồi đăng nhập để lấy Bearer token. Token có hiệu lực một giờ trong phiên máy chủ đang chạy.
- `TOY_TAX_BPS` và `TOY_SHIPPING_FEE` là cấu hình mô phỏng. Backend tính và chốt hai khoản này khi tạo đơn COD.
