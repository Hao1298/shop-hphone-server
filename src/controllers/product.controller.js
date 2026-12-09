import { products, generateId } from "../data/products.js";

// GET /api/products?keyword=iphone&category=iPhone
export function getAll(req, res) {
  const { keyword = "", category } = req.query;
  const kw = String(keyword).toLowerCase();
  const result = products.filter(
    (p) =>
      p.name.toLowerCase().includes(kw) &&
      (!category || p.category === category)
  );
  res.json(result);
}

// GET /api/products/:id
export function getById(req, res) {
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) {
    return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
  }
  res.json(product);
}

// POST /api/products
export function create(req, res) {
  const { name, price, category, stock = 0 } = req.body;
  if (
    typeof name !== "string" ||
    !name.trim() ||
    typeof price !== "number" ||
    Number.isNaN(price) ||
    price < 0 ||
    typeof category !== "string" ||
    !category.trim() ||
    typeof stock !== "number" ||
    Number.isNaN(stock) ||
    stock < 0
  ) {
    return res
      .status(400)
      .json({ message: "Thiếu name, category hoặc price/stock không hợp lệ" });
  }
  const product = {
    id: generateId(),
    name: name.trim(),
    price,
    category: category.trim(),
    stock,
  };
  products.push(product);
  res.status(201).json(product); // 201 Created
}

// PUT /api/products/:id
export function update(req, res) {
  const index = products.findIndex((p) => p.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
  }

  const current = products[index];
  const nextName = req.body.name !== undefined ? req.body.name : current.name;
  const nextPrice = req.body.price !== undefined ? req.body.price : current.price;
  const nextCategory =
    req.body.category !== undefined ? req.body.category : current.category;
  const nextStock = req.body.stock !== undefined ? req.body.stock : current.stock;

  if (
    typeof nextName !== "string" ||
    !nextName.trim() ||
    typeof nextPrice !== "number" ||
    Number.isNaN(nextPrice) ||
    nextPrice < 0 ||
    typeof nextCategory !== "string" ||
    !nextCategory.trim() ||
    typeof nextStock !== "number" ||
    Number.isNaN(nextStock) ||
    nextStock < 0
  ) {
    return res
      .status(400)
      .json({ message: "Thiếu name, category hoặc price/stock không hợp lệ" });
  }

  products[index] = {
    ...current,
    name: nextName.trim(),
    price: nextPrice,
    category: nextCategory.trim(),
    stock: nextStock,
  };
  res.json(products[index]);
}

// PATCH /api/products/:id/stock
export function updateStock(req, res) {
  const index = products.findIndex((p) => p.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
  }

  const { stock } = req.body;
  if (typeof stock !== "number" || Number.isNaN(stock) || stock < 0) {
    return res.status(400).json({ message: "stock phải là số không âm" });
  }

  products[index] = {
    ...products[index],
    stock,
  };
  res.json(products[index]);
}

// DELETE /api/products/:id
export function remove(req, res) {
  const index = products.findIndex((p) => p.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
  }
  products.splice(index, 1);
  res.status(204).end(); // 204 No Content
}

// GET /api/categories
export function getCategories(req, res) {
  const categories = [...new Set(products.map((p) => p.category))];
  res.json(categories);
}
