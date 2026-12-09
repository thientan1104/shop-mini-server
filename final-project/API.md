# Danh sách API dự kiến cho website bán đồ chơi

| Phương thức và đường dẫn | Quyền | Chức năng và kết quả chính |
|---|---|---|
| GET /api/categories | Công khai | Danh mục, 200 |
| GET /api/products | Công khai | Danh sách 200, lọc keyword, category, ageMonths, minPrice, maxPrice, không trả giá nhập |
| GET /api/products/:id | Công khai | Chi tiết 200 hoặc 404, không trả giá nhập |
| POST /api/auth/register | Công khai | Tạo tài khoản 201, dữ liệu sai 400, email trùng 409 |
| POST /api/auth/login | Công khai | Đăng nhập 200 hoặc 401 |
| GET /api/cart | Khách đăng nhập | Đọc giỏ của mình, 200 |
| PUT /api/cart/items/:productId | Khách đăng nhập | Đặt số lượng món, 200 hoặc 400/404 |
| DELETE /api/cart/items/:productId | Khách đăng nhập | Bỏ một món, 204 |
| GET /api/addresses | Khách đăng nhập | Xem địa chỉ đã lưu, 200 |
| POST /api/addresses | Khách đăng nhập | Lưu địa chỉ, 201 hoặc 400 |
| PATCH /api/addresses/:id | Khách đăng nhập | Sửa địa chỉ của mình, 200 hoặc 400/404 |
| DELETE /api/addresses/:id | Khách đăng nhập | Xóa địa chỉ của mình, 204 hoặc 404 |
| POST /api/orders | Khách đăng nhập | Tạo đơn COD, chốt giá và thuế từng dòng cùng phí giao, 201 hoặc 400/409 |
| GET /api/orders | Khách đăng nhập | Danh sách đơn của mình, 200 |
| GET /api/orders/:id | Khách đăng nhập | Chi tiết và tổng phải trả của đơn thuộc mình, 200 hoặc 404 |
| POST /api/admin/categories | Quản trị | Thêm danh mục, 201 hoặc 400/409 |
| PATCH /api/admin/categories/:id | Quản trị | Sửa danh mục, 200 hoặc 400/404 |
| GET /api/admin/products | Quản trị | Quản lý danh mục hàng, có giá nhập, 200 |
| POST /api/admin/products | Quản trị | Thêm mặt hàng, 201 hoặc 400/409 |
| PATCH /api/admin/products/:id | Quản trị | Sửa giá, tồn hoặc trạng thái bán, 200 hoặc 400/404 |
| GET /api/admin/orders | Quản trị | Danh sách đơn, 200 |
| GET /api/admin/orders/:id | Quản trị | Xem đơn, 200 hoặc 404 |
| PATCH /api/admin/orders/:id/status | Quản trị | Cập nhật trạng thái, 200 hoặc 400/404/409 |

API yêu cầu đăng nhập trả 401 khi chưa xác thực, 403 khi sai vai trò. Máy chủ tính tiền hàng, thuế và phí vận chuyển. Cặp ảnh đại diện theo sản phẩm và địa chỉ mặc định theo người dùng cần được kiểm soát khi ghi dữ liệu. Đơn và tồn kho phải cập nhật cùng giao dịch.
