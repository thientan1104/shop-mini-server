USE toy_shop;
START TRANSACTION;
INSERT INTO categories (id, name, slug) VALUES
  (1, 'Đồ chơi lắp ráp', 'lap-rap'),
  (2, 'Đồ chơi giáo dục', 'giao-duc'),
  (3, 'Xe mô hình', 'xe-mo-hinh'),
  (4, 'Thú bông', 'thu-bong');
INSERT INTO brands (id, name, slug) VALUES (1, 'Toy Studio', 'toy-studio'), (2, 'Little Play', 'little-play');
INSERT INTO products (id, category_id, brand_id, sku, slug, name, cost_price, price, stock, min_age_months, max_age_months, material, safety_warning) VALUES
  (1,1,1,'LR-01','lap-rap-xe','Bộ lắp ráp xe',120000,180000,12,72,NULL,'Nhựa','Có chi tiết nhỏ.'),
  (2,1,1,'LR-02','lap-rap-nha','Bộ lắp ráp nhà',150000,220000,5,72,NULL,'Nhựa','Có chi tiết nhỏ.'),
  (3,2,2,'GD-01','puzzle-go','Bảng ghép hình gỗ',85000,130000,18,36,96,'Gỗ',NULL),
  (4,2,2,'GD-02','the-chu','Thẻ học chữ',35000,65000,25,36,84,'Giấy',NULL),
  (5,3,1,'XM-01','xe-cuu-hoa','Xe cứu hỏa mô hình',90000,145000,7,48,NULL,'Nhựa',NULL),
  (6,3,1,'XM-02','xe-buyt','Xe buýt mô hình',80000,125000,0,48,NULL,'Kim loại',NULL),
  (7,4,2,'TB-01','gau-bong','Gấu bông',68000,110000,9,36,NULL,'Vải',NULL),
  (8,4,2,'TB-02','tho-bong','Thỏ bông',60000,99000,10,36,NULL,'Vải',NULL);
INSERT INTO product_images (product_id, image_url, alt_text, is_primary) VALUES
  (1,'https://placehold.co/600x400?text=Bo+lap+rap+xe','Bộ lắp ráp xe',TRUE),
  (3,'https://placehold.co/600x400?text=Bang+ghep+hinh','Bảng ghép hình gỗ',TRUE);
COMMIT;
