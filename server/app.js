import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import connectDB from './config/db.js';
import 'dotenv/config';
import productRoutes from './routes/product.js';
import cartRoutes from './routes/cart.js';

// Create Express app
const app = express();

// Middleware
app.use(cors());
// Note: bodyParser.json() is often just express.json() in modern Express
app.use(bodyParser.json());

// MongoDB Connection
connectDB();

// Use Routes
app.use('/api', productRoutes);
app.use('/api', cartRoutes);

// Simple base route
app.get('/', (req, res) => {
    res.send('Welcome to the E-commerce Backend API (ESM Version)');
});

export default app;