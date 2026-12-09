// Buổi 5: dữ liệu tạm trong bộ nhớ. Tắt server là mất thay đổi.
// Buổi 6 sẽ thay bằng MySQL.
export const products = [
  { id: 1, name: "iPhone 16 Pro Max 256GB", price: 34990000, category: "iPhone", stock: 12 },
  { id: 2, name: "iPhone 15 Pro 128GB", price: 25490000, category: "iPhone", stock: 8 },
  { id: 3, name: "iPhone 14 128GB", price: 17290000, category: "iPhone", stock: 0 },
  { id: 4, name: "Samsung Galaxy S24 Ultra 256GB", price: 29990000, category: "Samsung", stock: 10 },
  { id: 5, name: "Samsung Galaxy Z Flip6 256GB", price: 24990000, category: "Samsung", stock: 6 },
  { id: 6, name: "Samsung Galaxy A55 5G 128GB", price: 9690000, category: "Samsung", stock: 18 },
  { id: 7, name: "Xiaomi 14 Ultra 512GB", price: 27990000, category: "Xiaomi", stock: 5 },
  { id: 8, name: "Xiaomi Redmi Note 13 Pro+ 5G", price: 9490000, category: "Xiaomi", stock: 15 },
  { id: 9, name: "OPPO Find X7 Ultra 256GB", price: 23990000, category: "OPPO", stock: 7 },
  { id: 10, name: "OPPO Reno11 F 5G 256GB", price: 8490000, category: "OPPO", stock: 14 },
  { id: 11, name: "Google Pixel 9 Pro XL 256GB", price: 28990000, category: "Google Pixel", stock: 4 },
  { id: 12, name: "Google Pixel 8a 128GB", price: 12490000, category: "Google Pixel", stock: 9 },
];

let nextId = products.length + 1;
export const generateId = () => nextId++;
