import express from 'express';
import { getCart, addToCart, removeFromCart, checkout } from '../controllers/cart.js';

const router = express.Router();

// GET /api/cart
router.get('/cart', getCart);

// POST /api/cart
router.post('/cart', addToCart);

// DELETE /api/cart/:id
router.delete('/cart/:id', removeFromCart);

// POST /api/checkout
router.post('/checkout', checkout);

export default router;