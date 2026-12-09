# Lab 5 — Ghi chú code và kiểm thử

| Bước / File | Dòng hoặc đoạn đã làm | Mục đích và kết quả |
|---|---|---|
| 1 · database/schema.sql | CREATE TABLE, PRIMARY KEY, FOREIGN KEY, ON DELETE CASCADE | Tạo 5 bảng ShopMini. Khóa ngoại products.category_id từ chối danh mục 99 với mã SQL 1452. Bản này bỏ DROP DATABASE để tránh xóa dữ liệu khi nhập nhầm vào máy đang dùng. |
| 1 · database/seed.sql | INSERT INTO categories và INSERT INTO products | Kiểm tra MariaDB có 4 danh mục, 12 sản phẩm. Ngoài dữ liệu có trong trích đoạn Word, phần còn lại là dữ liệu bổ sung vì chưa có ZIP mẫu. |
| 2 · package.json | type: module, npm run dev và npm start | Dùng import/export, Node đọc biến môi trường từ .env và tự khởi động lại với chế độ watch. npm run dev đã chạy cổng 4000. |
| 2 · .gitignore | node_modules/ và .env | Giữ cấu hình mẫu trong .env.example để người khác có thể tạo .env cục bộ. |
| 3 · src/app.js | cors(), express.json(), GET /api/health, app.use("/api/products", ...), xử lý 404 | Cho phép gọi từ frontend khác cổng, đọc JSON, gắn router. Health trả 200 và URL tùy ý trả 404. |
| 3 · src/server.js | process.env.PORT và app.listen(...) | Server lắng nghe trên cổng đã cấu hình. |
| 4 · src/data/products.js | products và generateId() | Giữ 6 sản phẩm mẫu trong bộ nhớ và cấp ID liên tiếp. Thêm sản phẩm lần đầu được ID 7. |
| 4 · src/controllers/product.controller.js | getAll và getById | Lọc tên/danh mục, tìm sản phẩm theo ID, trả 404 khi không thấy. |
| 4 · src/controllers/product.controller.js | create, update, remove | Thêm hợp lệ trả 201, dữ liệu sai trả 400. Sửa giữ nguyên ID. Xóa trả 204, đọc lại ID đã xóa trả 404. |
| 4 · src/routes/product.routes.js | router.get/post/put/patch/delete | Nối phương thức và đường dẫn với hàm xử lý. |
| BTVN · src/controllers/product.controller.js | updateStock và validProduct | PATCH chỉ nhận stock nguyên không âm. PUT từ chối giá âm và giữ nguyên bản ghi nếu dữ liệu sai. |
| BTVN · src/app.js | GET /api/categories và Set | Kết quả có 4 danh mục, không trùng tên. |
| 5 · requests.http | Các request GET/POST/PUT/PATCH/DELETE | Đã xác minh qua HTTP. Hai request có nhãn “ảnh nộp” dùng để chụp trong VS Code. |
| Đề tài riêng · final-project/ | schema.sql, seed.sql, erd.dbml, API.md | SQL chạy trên MariaDB, tạo 10 bảng và 8 sản phẩm mẫu. DBML dùng cho ERD, API.md là thiết kế API của đề tài. |

Để ghi chú kèm số dòng theo bản đang mở, bật số dòng trong VS Code và ghi số dòng tại vị trí hiện tại. Các tên hàm và đoạn code trong bảng giúp tìm lại đúng phần bằng Ctrl + F.

## Chạy và chụp minh chứng

1. Trong shop-mini-server, chạy `npm ci`, sao chép `.env.example` thành `.env`, rồi chạy `npm run dev`. Mở `http://localhost:4000/api/health` để kiểm tra.
2. Kết nối Workbench vào MariaDB của phiên này qua TCP `127.0.0.1:3307`, tài khoản `root`, mật khẩu trống. Nếu dùng MySQL/XAMPP của bạn ở cổng khác thì chạy `database/schema.sql` và `database/seed.sql` lần lượt trên cơ sở dữ liệu mới. Chụp danh sách 5 bảng trong schema `shopmini`.
3. Trong VS Code, mở `requests.http` với extension REST Client (Huachao Mao). Nhấn Send Request ở phần POST và chụp `201 Created`. Gửi DELETE và chụp `204 No Content`. Nếu đã dùng DELETE trước đó, khởi động lại API để khôi phục dữ liệu tạm.
4. Nhập nội dung `final-project/erd.dbml` vào dbdiagram.io để mở ERD đề tài shop đồ chơi. SQL đề tài dùng schema riêng `toy_shop`.

## Vị trí đoạn code trong bản nộp

- database/schema.sql — dòng 4, 8, 17, 19, 27, 36, 38, 44, 45.
- database/seed.sql — dòng 4, 7.
- package.json — dòng 1.
- src/app.js — dòng 7, 8, 10, 13, 14, 17, 20.
- src/server.js — dòng 4.
- src/data/products.js — dòng 1, 11.
- src/controllers/product.controller.js — dòng 29, 40, 45, 53, 56, 72, 85, 90.
- src/routes/product.routes.js — dòng 5, 6, 7, 8, 9, 10.
- requests.http — dòng 15, 54.
