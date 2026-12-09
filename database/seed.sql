USE hphone;

INSERT INTO categories (name) VALUES
  ('iPhone'),
  ('Samsung'),
  ('Xiaomi'),
  ('OPPO'),
  ('Google Pixel');

INSERT INTO products (name, price, image_url, description, stock, category_id) VALUES
  ('iPhone 16 Pro Max 256GB', 34990000, '/images/iphone-16-pro-max.png', 'Chip A18 Pro mạnh mẽ, khung viền Titan siêu bền, camera Telephoto 5x sắc nét.', 12, 1),
  ('iPhone 15 Pro 128GB', 25490000, '/images/iphone-15-pro.png', 'Thiết kế Titan tự nhiên gọn nhẹ, nút tác vụ Action Button, cổng sạc USB-C tốc độ cao.', 8, 1),
  ('iPhone 14 128GB', 17290000, '/images/iphone-14.png', 'Màn hình Super Retina XDR 6.1 inch, camera kép chụp đêm ấn tượng, pin bền bỉ.', 0, 1),

  ('Samsung Galaxy S24 Ultra 256GB', 29990000, '/images/galaxy-s24-ultra.png', 'Tích hợp Galaxy AI thông minh, bút S Pen quyền năng, khung Titan và camera 200MP.', 10, 2),
  ('Samsung Galaxy Z Flip6 256GB', 24990000, '/images/galaxy-z-flip6.png', 'Thiết kế gập nhỏ gọn thời thượng, màn hình phụ FlexWindow đa năng, chip Snapdragon 8 Gen 3.', 6, 2),
  ('Samsung Galaxy A55 5G 128GB', 9690000, '/images/galaxy-a55.png', 'Khung viền kim loại sang trọng, màn hình Super AMOLED 120Hz, kháng nước chuẩn IP67.', 18, 2),

  ('Xiaomi 14 Ultra 512GB', 27990000, '/images/xiaomi-14-ultra.png', 'Cụm 4 camera hợp tác cùng Leica, cảm biến chính 1 inch, sạc nhanh HyperCharge 90W.', 5, 3),
  ('Xiaomi Redmi Note 13 Pro+ 5G', 9490000, '/images/redmi-note-13-pro-plus.png', 'Màn hình cong AMOLED 1.5K 120Hz, camera 200MP OIS, sạc siêu tốc 120W.', 15, 3),

  ('OPPO Find X7 Ultra 256GB', 23990000, '/images/oppo-find-x7-ultra.png', 'Mặt lưng da thuần chay hai tông màu, hệ thống camera Hasselblad chân dung chuyên nghiệp.', 7, 4),
  ('OPPO Reno11 F 5G 256GB', 8490000, '/images/oppo-reno11-f.png', 'Thiết kế vân đá tự nhiên mỏng nhẹ, camera chân dung 64MP, sạc nhanh SUPERVOOC 67W.', 14, 4),

  ('Google Pixel 9 Pro XL 256GB', 28990000, '/images/pixel-9-pro-xl.png', 'Trải nghiệm Android thuần khiết tích hợp sâu Gemini AI, camera thuật toán hàng đầu.', 4, 5),
  ('Google Pixel 8a 128GB', 12490000, '/images/pixel-8a.png', 'Chip Google Tensor G3, hỗ trợ cập nhật hệ điều hành 7 năm, chụp ảnh sắc nét mọi điều kiện.', 9, 5);
