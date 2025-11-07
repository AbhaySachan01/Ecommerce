import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { FiShoppingCart, FiBox } from 'react-icons/fi';
import { useCart } from '../context/cartContext';
import Footer from '../components/Footer';
import { Toaster } from 'react-hot-toast'; // <-- 1. Toaster को इम्पोर्ट करें

const Layout = () => {
  const { cart } = useCart();
  const cartItemCount = cart ? cart.cartItems.reduce((sum, item) => sum + item.qty, 0) : 0;

  const getNavLinkClass = ({ isActive }) =>
    `flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
      isActive
        ? 'bg-blue-100 text-blue-700'
        : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900'
    }`;

  return (
    <div className="bg-gray-50 min-h-screen flex flex-col font-sans">
      {/* --- 2. Toaster कंपोनेंट को यहाँ रखें --- */}
      <div><Toaster position="bottom-right" reverseOrder={false} /></div>

      {/* Header/Navbar */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-10">
        {/* ... (बाकी का हेडर कोड वैसा ही है) ... */}
        <nav className="container mx-auto px-6 py-3 flex justify-between items-center">
          <NavLink to="/" className="flex items-center gap-2 text-2xl font-bold text-gray-800">
            <FiBox className="text-blue-600" />
            <span>E-Commerce</span>
          </NavLink>
          <div className="flex items-center space-x-4">
            <NavLink to="/" className={getNavLinkClass}>
              Products
            </NavLink>
            <NavLink to="/cart" className={getNavLinkClass}>
              <div className="relative">
                <FiShoppingCart size={20} />
                {cartItemCount > 0 && (
                  <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                    {cartItemCount}
                  </span>
                )}
              </div>
              <span className="hidden sm:inline">Cart</span>
            </NavLink>
          </div>
        </nav>
      </header>

      {/* Page Content */}
      <main className="container mx-auto px-6 py-8 flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Layout;