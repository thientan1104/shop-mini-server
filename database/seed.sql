-- Danh mục và sản phẩm từ iMeoShop (giá, tồn kho dùng cho bài thực hành).
USE imeoshop;
START TRANSACTION;
INSERT INTO categories (id, name) VALUES
  (1, 'iPhone'),
  (2, 'iPad'),
  (3, 'Mac'),
  (4, 'Apple Watch');
INSERT INTO products (id, name, details, price, image_url, description, stock, category_id) VALUES
  (1, 'iPhone Duo', '256 GB', 64999000, '/images/apple/iphone-duo.webp', 'iPhone Duo – 256 GB. Thuộc danh mục iPhone tại iMeoShop. Giá và tồn kho dùng cho bài thực hành.', 4, 1),
  (2, 'iPhone 18 Pro', '256 GB', 38999000, '/images/apple/iphone-18-pro.webp', 'iPhone 18 Pro – 256 GB. Thuộc danh mục iPhone tại iMeoShop. Giá và tồn kho dùng cho bài thực hành.', 8, 1),
  (3, 'iPhone 18 Pro Max', '256 GB', 41999000, '/images/apple/iphone-18-pro.webp', 'iPhone 18 Pro Max – 256 GB. Thuộc danh mục iPhone tại iMeoShop. Giá và tồn kho dùng cho bài thực hành.', 0, 1),
  (4, 'iPhone Air', '256 GB', 34999000, '/images/apple/iphone-air.webp', 'iPhone Air – 256 GB. Thuộc danh mục iPhone tại iMeoShop. Giá và tồn kho dùng cho bài thực hành.', 5, 1),
  (5, 'iPhone 17', '256 GB', 28999000, '/images/apple/iphone-17.webp', 'iPhone 17 – 256 GB. Thuộc danh mục iPhone tại iMeoShop. Giá và tồn kho dùng cho bài thực hành.', 12, 1),
  (6, 'iPhone 17', '512 GB', 34999000, '/images/apple/iphone-17.webp', 'iPhone 17 – 512 GB. Thuộc danh mục iPhone tại iMeoShop. Giá và tồn kho dùng cho bài thực hành.', 7, 1),
  (7, 'iPhone 17e', '256 GB', 21999000, '/images/apple/iphone-17e.webp', 'iPhone 17e – 256 GB. Thuộc danh mục iPhone tại iMeoShop. Giá và tồn kho dùng cho bài thực hành.', 10, 1),
  (8, 'iPhone 16', '128 GB', 24999000, '/images/apple/iphone-16.webp', 'iPhone 16 – 128 GB. Thuộc danh mục iPhone tại iMeoShop. Giá và tồn kho dùng cho bài thực hành.', 6, 1),
  (9, 'iPad Pro 13 inch', 'Wi‑Fi · 256 GB', 45999000, '/images/apple/ipad-pro.jpg', 'iPad Pro 13 inch – Wi‑Fi · 256 GB. Thuộc danh mục iPad tại iMeoShop. Giá và tồn kho dùng cho bài thực hành.', 4, 2),
  (10, 'iPad Pro 11 inch', 'Wi‑Fi · 256 GB', 35599000, '/images/apple/ipad-pro.jpg', 'iPad Pro 11 inch – Wi‑Fi · 256 GB. Thuộc danh mục iPad tại iMeoShop. Giá và tồn kho dùng cho bài thực hành.', 8, 2),
  (11, 'iPad Air 13 inch', 'Wi‑Fi · 128 GB', 22999000, '/images/apple/ipad-air.jpg', 'iPad Air 13 inch – Wi‑Fi · 128 GB. Thuộc danh mục iPad tại iMeoShop. Giá và tồn kho dùng cho bài thực hành.', 6, 2),
  (12, 'iPad Air 11 inch', 'Wi‑Fi · 128 GB', 16999000, '/images/apple/ipad-air.jpg', 'iPad Air 11 inch – Wi‑Fi · 128 GB. Thuộc danh mục iPad tại iMeoShop. Giá và tồn kho dùng cho bài thực hành.', 10, 2),
  (13, 'iPad', 'Wi‑Fi · 128 GB', 9999000, '/images/apple/ipad.jpg', 'iPad – Wi‑Fi · 128 GB. Thuộc danh mục iPad tại iMeoShop. Giá và tồn kho dùng cho bài thực hành.', 15, 2),
  (14, 'iPad', 'Wi‑Fi · 256 GB', 12799000, '/images/apple/ipad.jpg', 'iPad – Wi‑Fi · 256 GB. Thuộc danh mục iPad tại iMeoShop. Giá và tồn kho dùng cho bài thực hành.', 7, 2),
  (15, 'iPad mini', 'Wi‑Fi · 128 GB', 13999000, '/images/apple/ipad-mini.jpg', 'iPad mini – Wi‑Fi · 128 GB. Thuộc danh mục iPad tại iMeoShop. Giá và tồn kho dùng cho bài thực hành.', 5, 2),
  (16, 'iPad mini', 'Wi‑Fi · 256 GB', 16799000, '/images/apple/ipad-mini.jpg', 'iPad mini – Wi‑Fi · 256 GB. Thuộc danh mục iPad tại iMeoShop. Giá và tồn kho dùng cho bài thực hành.', 0, 2),
  (17, 'MacBook Neo', '13 inch · 256 GB SSD', 19499000, '/images/apple/macbook-neo.webp', 'MacBook Neo – 13 inch · 256 GB SSD. Thuộc danh mục Mac tại iMeoShop. Giá và tồn kho dùng cho bài thực hành.', 10, 3),
  (18, 'MacBook Air 13 inch', '512 GB SSD', 35999000, '/images/apple/macbook-air.webp', 'MacBook Air 13 inch – 512 GB SSD. Thuộc danh mục Mac tại iMeoShop. Giá và tồn kho dùng cho bài thực hành.', 9, 3),
  (19, 'MacBook Air 15 inch', '512 GB SSD', 41999000, '/images/apple/macbook-air.webp', 'MacBook Air 15 inch – 512 GB SSD. Thuộc danh mục Mac tại iMeoShop. Giá và tồn kho dùng cho bài thực hành.', 6, 3),
  (20, 'MacBook Pro 14 inch', '512 GB SSD', 54999000, '/images/apple/macbook-pro.webp', 'MacBook Pro 14 inch – 512 GB SSD. Thuộc danh mục Mac tại iMeoShop. Giá và tồn kho dùng cho bài thực hành.', 5, 3),
  (21, 'MacBook Pro 16 inch', '1 TB SSD', 72999000, '/images/apple/macbook-pro.webp', 'MacBook Pro 16 inch – 1 TB SSD. Thuộc danh mục Mac tại iMeoShop. Giá và tồn kho dùng cho bài thực hành.', 4, 3),
  (22, 'iMac 24 inch', '256 GB SSD', 41499000, '/images/apple/imac.webp', 'iMac 24 inch – 256 GB SSD. Thuộc danh mục Mac tại iMeoShop. Giá và tồn kho dùng cho bài thực hành.', 6, 3),
  (23, 'Mac mini', '256 GB SSD', 24999000, '/images/apple/mac-mini.webp', 'Mac mini – 256 GB SSD. Thuộc danh mục Mac tại iMeoShop. Giá và tồn kho dùng cho bài thực hành.', 8, 3),
  (24, 'Mac Studio', '512 GB SSD', 69999000, '/images/apple/mac-studio.webp', 'Mac Studio – 512 GB SSD. Thuộc danh mục Mac tại iMeoShop. Giá và tồn kho dùng cho bài thực hành.', 0, 3),
  (25, 'Apple Watch Series 12', '42 mm · GPS', 11499000, '/images/apple/watch-series-12.webp', 'Apple Watch Series 12 – 42 mm · GPS. Thuộc danh mục Apple Watch tại iMeoShop. Giá và tồn kho dùng cho bài thực hành.', 10, 4),
  (26, 'Apple Watch Series 12', '46 mm · GPS', 12299000, '/images/apple/watch-series-12.webp', 'Apple Watch Series 12 – 46 mm · GPS. Thuộc danh mục Apple Watch tại iMeoShop. Giá và tồn kho dùng cho bài thực hành.', 8, 4),
  (27, 'Apple Watch Series 12', '42 mm · GPS + Cellular', 13999000, '/images/apple/watch-series-12.webp', 'Apple Watch Series 12 – 42 mm · GPS + Cellular. Thuộc danh mục Apple Watch tại iMeoShop. Giá và tồn kho dùng cho bài thực hành.', 6, 4),
  (28, 'Apple Watch Series 12', '46 mm · GPS + Cellular', 14999000, '/images/apple/watch-series-12.webp', 'Apple Watch Series 12 – 46 mm · GPS + Cellular. Thuộc danh mục Apple Watch tại iMeoShop. Giá và tồn kho dùng cho bài thực hành.', 4, 4),
  (29, 'Apple Watch SE 3', '40 mm · GPS', 6999000, '/images/apple/watch-se-3.webp', 'Apple Watch SE 3 – 40 mm · GPS. Thuộc danh mục Apple Watch tại iMeoShop. Giá và tồn kho dùng cho bài thực hành.', 12, 4),
  (30, 'Apple Watch SE 3', '44 mm · GPS', 7799000, '/images/apple/watch-se-3.webp', 'Apple Watch SE 3 – 44 mm · GPS. Thuộc danh mục Apple Watch tại iMeoShop. Giá và tồn kho dùng cho bài thực hành.', 9, 4),
  (31, 'Apple Watch SE 3', '44 mm · GPS + Cellular', 9299000, '/images/apple/watch-se-3.webp', 'Apple Watch SE 3 – 44 mm · GPS + Cellular. Thuộc danh mục Apple Watch tại iMeoShop. Giá và tồn kho dùng cho bài thực hành.', 5, 4),
  (32, 'Apple Watch Ultra 4', '49 mm · GPS + Cellular', 23999000, '/images/apple/watch-ultra-4.webp', 'Apple Watch Ultra 4 – 49 mm · GPS + Cellular. Thuộc danh mục Apple Watch tại iMeoShop. Giá và tồn kho dùng cho bài thực hành.', 0, 4);
COMMIT;
