import React, { useState } from 'react';
import { FiPlus, FiMinus, FiShoppingCart } from 'react-icons/fi'; 

const ProductCard = ({ product, onAddToCart }) => {
  const [quantity, setQuantity] = useState(1);

  const increment = () => setQuantity(prev => prev + 1);
  const decrement = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

  const handleAddToCartClick = () => {
    onAddToCart(product.id, quantity);
  };

  return (
    <div className="group bg-white border border-gray-200 rounded-lg shadow-sm flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      {/* Image Placeholder */}
      <div className="bg-gray-200 aspect-w-1 aspect-h-1">
        <img 
          src={product.imageUrl} 
          alt={product.name} 
          className="w-full h-48 object-cover" 
        />
      </div>


      {/* Product Info */}
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-semibold text-gray-800">
          {product.name}
        </h3>
        <p className="mt-2 text-xl font-bold text-gray-900">
          ${product.price.toFixed(2)}
        </p>
      </div>

      
      <div className="flex border-t border-gray-200">
        {/* Quantity Selector */}
        <div className="flex items-center">
          <button
            onClick={decrement}
            className="p-3 text-gray-600 hover:bg-gray-100 transition-colors"
            aria-label="Decrease quantity"
          >
            <FiMinus />
          </button>
          <span className="px-4 py-3 text-lg font-medium border-x border-gray-200">
            {quantity}
          </span>
          <button
            onClick={increment}
            className="p-3 text-gray-600 hover:bg-gray-100 transition-colors"
            aria-label="Increase quantity"
          >
            <FiPlus />
          </button>
        </div>

        {/* Add to Cart बटन (यह बची हुई जगह को भरता है) */}
        <button
          onClick={handleAddToCartClick}
          className="flex-grow flex items-center justify-center gap-2 bg-blue-600 text-white font-semibold p-3 text-center transition-colors duration-300 hover:bg-blue-700"
        >
          <FiShoppingCart />
          <span className="hidden sm:inline">Add to Cart</span>
        </button>
      </div>
    </div>
  );
};

export default ProductCard;