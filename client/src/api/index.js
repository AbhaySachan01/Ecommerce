import axios from 'axios';

// Vite `import.meta.env` का उपयोग करता है
const API_URL = import.meta.env.VITE_BACKEND_URL;

// Products API
export const getProducts = () => axios.get(`${API_URL}/products`);

// Cart API
export const getCart = () => axios.get(`${API_URL}/cart`);
export const addToCart = (productId, qty) => axios.post(`${API_URL}/cart`, { productId, qty });
export const removeFromCart = (id) => axios.delete(`${API_URL}/cart/${id}`);

// Checkout API
export const checkout = (cartItems) => axios.post(`${API_URL}/checkout`, { cartItems });