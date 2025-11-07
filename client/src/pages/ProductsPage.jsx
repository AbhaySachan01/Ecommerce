import React, { useState, useEffect } from 'react';
import { getProducts, addToCart } from '../api/index';
import { useCart } from '../context/cartContext'
import ProductCard from '../components/ProductCard';
import toast from 'react-hot-toast'; 

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { fetchCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await getProducts();
        setProducts(response.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const handleAddToCart = async (productId, quantity, productName) => { 
    try {
      await addToCart(productId, quantity);
      await fetchCart();
      
      toast.success(`${quantity} x ${productName} added to cart!`);
      
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Could not add to cart';
      toast.error(errorMessage);
    }
  };

  if (loading) {
    return <div className="text-center text-gray-500">Loading products...</div>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-8">
        Discover Our Products
      </h1>
      
      {products.length === 0 ? (
        <div className="bg-white p-8 rounded-lg shadow-md text-center text-gray-500">
          <p>No products found at the moment. Please check back later.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onAddToCart={(productId, quantity) => handleAddToCart(productId, quantity, product.name)} 
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductsPage;