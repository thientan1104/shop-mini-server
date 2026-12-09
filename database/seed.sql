-- Dữ liệu cho CSDL mới. Các sản phẩm ngoài trích đoạn đề là dữ liệu bổ sung.
USE shopmini;
START TRANSACTION;
INSERT INTO categories (id, name) VALUES
  (1, 'Thời trang'), (2, 'Điện tử'), (3, 'Gia dụng'), (4, 'Phụ kiện');

INSERT INTO products (name, price, image_url, description, stock, category_id) VALUES
  ('Áo thun basic', 150000, 'https://placehold.co/400x300?text=Ao+thun', 'Áo thun cotton 100%, form regular, thấm hút mồ hôi tốt.', 12, 1),
  ('Quần jean slim', 420000, 'https://placehold.co/400x300?text=Quan+jean', 'Quần jean co giãn nhẹ, ống đứng ôm vừa.', 5, 1),
  ('Tai nghe Bluetooth', 690000, 'https://placehold.co/400x300?text=Tai+nghe', 'Tai nghe không dây, pin 20 giờ, Bluetooth 5.3.', 0, 2),
  ('Bình giữ nhiệt 500ml', 185000, 'https://placehold.co/400x300?text=Binh+giu+nhiet', 'Bình hai lớp dung tích 500 ml.', 20, 3),
  ('Balo laptop 15 inch', 550000, 'https://placehold.co/400x300?text=Balo+laptop', 'Balo có ngăn đựng laptop.', 8, 4),
  ('Chuột không dây', 245000, 'https://placehold.co/400x300?text=Chuot', 'Chuột không dây dùng cổng USB.', 15, 2),
  ('Áo khoác gió', 390000, 'https://placehold.co/400x300?text=Ao+khoac', 'Áo khoác gió có mũ.', 7, 1),
  ('Bàn phím có dây', 320000, 'https://placehold.co/400x300?text=Ban+phim', 'Bàn phím cắm USB.', 10, 2),
  ('Bộ ly thủy tinh', 120000, 'https://placehold.co/400x300?text=Bo+ly', 'Bộ gồm bốn ly thủy tinh.', 18, 3),
  ('Hộp đựng thực phẩm', 89000, 'https://placehold.co/400x300?text=Hop+dung', 'Hộp đựng có nắp kín.', 16, 3),
  ('Móc khóa vải', 45000, 'https://placehold.co/400x300?text=Moc+khoa', 'Móc khóa có quai vải.', 25, 4),
  ('Ví da nam', 280000, 'https://placehold.co/400x300?text=Vi+da', 'Ví da bò thật, nhiều ngăn đựng thẻ.', 9, 4);
COMMIT;
