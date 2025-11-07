import express from 'express';
import { getProducts } from '../controllers/product.js';

const router = express.Router();

// GET /api/products
router.get('/products', getProducts);

export default router;