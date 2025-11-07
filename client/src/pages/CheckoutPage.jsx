import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { checkout, getProducts } from '../api/index';
import { useCart } from '../context/cartContext';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  //  CartContext
  const { cart, loading: cartLoading, fetchCart } = useCart();
  
  const [receipt, setReceipt] = useState(null);
  
  const [allProducts, setAllProducts] = useState(location.state?.allProducts || []);

  useEffect(() => {
    const fetchAllProducts = async () => {
      if (allProducts.length === 0) {
        try {
          const response = await getProducts();
          setAllProducts(response.data);
        } catch (error) {
          console.error("Failed to fetch products for checkout:", error);
        }
      }
    };
    fetchAllProducts();
  }, [allProducts]);

  const handleConfirmCheckout = async () => {
    try {
      const response = await checkout(cart.cartItems);
      setReceipt(response.data);
      await fetchCart(); 
    } catch (error) {
      alert(`Error: ${error.response?.data?.message || 'Checkout failed'}`);
    }
  };
  

  if (cartLoading) {
    return <div className="text-center text-gray-500">Loading checkout...</div>;
  }
  
  if (receipt) {
    return (
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md text-center">
        <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100 mb-4">
          <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-3xl font-bold text-green-600 mb-4">Checkout Successful!</h2>
        <p className="text-gray-600 mb-6">Thank you for your order.</p>
        <div className="text-left bg-gray-50 p-4 rounded-lg border border-gray-200">
          <h4 className="font-bold text-lg mb-2">Receipt Details</h4>
          <p><strong>Total Paid:</strong> ${receipt.total.toFixed(2)}</p>
          <p><strong>Date:</strong> {new Date(receipt.timestamp).toLocaleString()}</p>
        </div>
        <button onClick={() => navigate('/')} className="mt-8 w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition-colors">
          Continue Shopping
        </button>
      </div>
    );
  }


  if (!cart || cart.cartItems.length === 0) {
    return (
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Nothing to checkout.</h2>
        <p className="text-gray-600 mb-6">Your cart is empty.</p>
        <button onClick={() => navigate('/')} className="bg-blue-600 text-white font-semibold py-2 px-5 rounded-lg hover:bg-blue-700 transition-colors">
          Go to Products
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Confirm Your Order</h2>
      <div className="space-y-3 mb-6 border-b pb-4">
        {cart.cartItems.map(item => {
          const productDetails = allProducts.find(p => p.id === item.productId);
          if (!productDetails) return <div key={item.productId}>Loading product details...</div>;
          
          return (
            <div key={item.productId} className="flex justify-between text-gray-600">
                <span>{productDetails.name} (x{item.qty})</span>
                <span>${(productDetails.price * item.qty).toFixed(2)}</span>
            </div>
          );
        })}
      </div>
      <div className="pt-4 flex justify-between items-center font-bold text-xl text-gray-900">
          <span>Order Total:</span>
          <span>${cart.total.toFixed(2)}</span>
      </div>
      <button 
        onClick={handleConfirmCheckout} 
        className="mt-8 w-full bg-green-600 text-white font-bold py-3 rounded-lg hover:bg-green-700 transition-colors"
      >
        Confirm and Pay
      </button>
    </div>
  );
};

export default CheckoutPage;