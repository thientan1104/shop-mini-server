# Lab 5 – CSDL iMeoShop và REST API với Express

1. Chạy `database/schema.sql` và `database/seed.sql` trong phpMyAdmin để tạo CSDL `imeoshop`. Schema gồm `categories`, `products`, `users`, `orders` và `order_items`. Seed có 4 danh mục, mỗi danh mục 8 sản phẩm, giữ mã và cấu hình từ iMeoShop.
2. Chạy `npm ci`, sao chép `.env.example` thành `.env` nếu chưa có, rồi chạy `npm run dev`. API Lab 5 thao tác trên mảng trong bộ nhớ theo đề. Cơ sở dữ liệu được dùng cho bước nối MySQL ở Lab 6.
3. Mở `requests.http` trong REST Client. Mục tạo sản phẩm phải chạy trước mục sửa hoặc xóa sản phẩm thử. Dữ liệu API bộ nhớ được khởi tạo lại khi khởi động server.
4. Chụp màn hình 5 bảng trong phpMyAdmin và các phản hồi `GET 200`, `POST 201`, `DELETE 204` trong VS Code. Sau đó dán link repository theo đề.

Bài tập bổ sung gồm cập nhật tồn kho và lấy danh mục. Phần thiết kế đề tài shop đồ chơi dùng các tệp trong `final-project/`.
