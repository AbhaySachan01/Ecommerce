import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import { getCart } from '../api/index';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchCart = useCallback(async () => {
    try {
      const response = await getCart();
      setCart(response.data);
    } catch (error) {
      console.error("Failed to fetch cart:", error);
      setCart({ cartItems: [], total: 0 }); 
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);


  const value = { cart, fetchCart, loading };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

// 3. एक कस्टम हुक बनाएँ ताकि इसे आसानी से उपयोग किया जा सके
export const useCart = () => {
  return useContext(CartContext);
};