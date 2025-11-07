import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import { getCart, removeFromCart, getProducts } from '../api/index';

const CartPage = () => {
  const [cart, setCart] = useState(null);
  
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();


  const fetchData = async () => {
    try {
      const [cartResponse, productsResponse] = await Promise.all([
        getCart(),
        getProducts()
      ]);
      setCart(cartResponse.data);
      setProducts(productsResponse.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

 
  const handleRemove = async (productId) => {
    try {
      await removeFromCart(productId);
      const cartResponse = await getCart(); 
      setCart(cartResponse.data);
    } catch (error) {
      console.error("Error removing from cart:", error);
    }
  };

   const handleCheckout = () => {
    navigate('/checkout', { state: { cartItems: cart.cartItems, total: cart.total, allProducts: products } });
  };

  if (!cart || products.length === 0) {
    return <div className="text-center text-gray-500">Loading your cart...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-900 mb-8">Your Shopping Cart</h2>
      
      {cart.cartItems.length === 0 ? (
        <div className="bg-white p-8 rounded-lg shadow-md text-center text-gray-500">
          <p className="text-xl">Your cart is empty.</p>
          <button onClick={() => navigate('/')} className="mt-4 bg-blue-600 text-white font-semibold py-2 px-5 rounded-lg hover:bg-blue-700 transition-colors">
            Start Shopping
          </button>
        </div>
      ) : (
        <div className="lg:flex lg:gap-8">
          {/* Cart Items */}
          <div className="flex-grow bg-white p-6 rounded-lg shadow-md">
            <ul role="list" className="divide-y divide-gray-200">
              {cart.cartItems.map(item => {
              
                const productDetails = products.find(p => p.id === item.productId);
                
            
                if (!productDetails) return null;

                return (
                  <li key={item.productId} className="flex py-6">
                    <div className="flex-shrink-0 w-24 h-24 border border-gray-200 rounded-md overflow-hidden">
                      <img 
                        src={productDetails.imageUrl} 
                        alt={productDetails.name}
                        className="w-full h-full object-cover object-center"
                      />
                    </div>

                    <div className="ml-4 flex-1 flex flex-col">
                      <div>
                        <div className="flex justify-between text-base font-medium text-gray-900">
                         
                          <h3>{productDetails.name}</h3>

                          <p className="ml-4">${(productDetails.price * item.qty).toFixed(2)}</p>
                        </div>
                      </div>
                      <div className="flex-1 flex items-end justify-between text-sm">
                        <p className="text-gray-500">Qty: {item.qty}</p>
                        <button onClick={() => handleRemove(item.productId)} className="font-medium text-red-600 hover:text-red-800">
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Order Summary */}
          <div className="mt-8 lg:mt-0 lg:w-80">
            <div className="bg-white p-6 rounded-lg shadow-md sticky top-24">
              <h3 className="text-lg font-semibold mb-4">Order Summary</h3>
              <div className="flex justify-between text-base font-medium text-gray-900 border-t border-gray-200 pt-4">
                <p>Total</p>
                <p>${cart.total.toFixed(2)}</p>
              </div>
              <p className="mt-1 text-sm text-gray-500">Shipping and taxes calculated at checkout.</p>
              <button 
                onClick={handleCheckout} 
                className="w-full mt-6 bg-green-600 text-white font-bold py-3 rounded-lg hover:bg-green-700 transition-colors"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;