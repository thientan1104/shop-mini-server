# Lab 8 · iMeoShop

- src/validators/auth.schema.js kiểm tra dữ liệu. Mật khẩu được băm bằng bcrypt với chi phí 10. Tài khoản đăng ký luôn là customer.
- src/middlewares/auth.js xác minh JWT, lấy quyền từ MySQL. Đơn hàng dùng ID từ phiên. API trả 404 khi khách xem đơn người khác.
- src/routes/auth.routes.js giới hạn 10 lần đăng nhập sai trong 15 phút. Helmet và giới hạn JSON 100 KB đặt ở app.js.
- Đơn chuyển từ pending sang confirmed, shipping rồi done. Hủy đơn chưa hoàn tất sẽ hoàn kho trong cùng giao dịch.
- Thử REST Client theo requests.http. Đăng nhập riêng bằng admin và khách, thay các biến token cục bộ và không commit giá trị thật.
