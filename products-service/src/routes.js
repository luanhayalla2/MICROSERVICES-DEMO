import express from 'express';
const router = express.Router();
import { createProduct, listProducts, getProduct, deleteProduct } from './controllers/productsControlles.js';

router.post('/', createProduct);
router.get('/', listProducts);
router.get('/:id', getProduct);
router.delete('/:id', deleteProduct);

export default router;

