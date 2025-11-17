import { v4 as uuidv4 } from 'uuid';

const products = [];

// POST /products
export const createProduct = (req, res) => {
  const { name, price } = req.body;
  if (!name || !price) return res.status(400).json({ error: 'Name and price are required' });
  const product = { id: uuidv4(), name, price, createdAt: new Date().toISOString() };
  products.push(product);
  res.status(201).json(product);
};

// GET /products
export const listProducts = (req, res) => {
  res.json(products);
};

// GET /products/:id
export const getProduct = (req, res) => {
  const product = products.find(p => p.id === req.params.id);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json(product);
};

// DELETE /products/:id
export const deleteProduct = (req, res) => {
  const idx = products.findIndex(p => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Product not found' });
  products.splice(idx, 1);
  res.sendStatus(204);
};






