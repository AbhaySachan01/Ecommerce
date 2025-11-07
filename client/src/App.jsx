// src/App.jsx

import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Layout from './layouts/Layout';

import ProductsPage from './pages/ProductsPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';

function App() {
  return (
    <Routes>
     
      <Route path="/" element={<Layout />}>
        <Route index element={<ProductsPage />} />
        <Route path="cart" element={<CartPage />} />
        <Route path="checkout" element={<CheckoutPage />} />
        
      </Route>
    </Routes>
  );
}

export default App;