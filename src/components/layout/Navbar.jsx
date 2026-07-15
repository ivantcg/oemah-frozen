import { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingCart, FaUserCircle } from 'react-icons/fa';
// Import ikon seafood dari Gi (Game Icons)
import { GiShrimp, GiFishCooked, GiCrab, GiSnail } from 'react-icons/gi';
import { CartContext } from '../../context/CartContext';
import CartDrawer from '../ui/CartDrawer';

import oemahLogo from '../../assets/logo.png'; 

export default function Navbar() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const { cartItems } = useContext(CartContext);
  
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      {/* BAR SOSMED/KATEGORI SEAFOOD */}
      <div className="bg-sky-500 py-1">
        <div className="container mx-auto px-4 flex justify-start gap-6 text-white">
          <Link to="/products" className="hover:text-blue-200 transition-colors"><GiShrimp size={20} /></Link>
          <Link to="/products" className="hover:text-blue-200 transition-colors"><GiFishCooked size={20} /></Link>
          <Link to="/products" className="hover:text-blue-200 transition-colors"><GiCrab size={20} /></Link>
          <Link to="/products" className="hover:text-blue-200 transition-colors"><GiSnail size={20} /></Link>
        </div>
      </div>

      {/* NAVBAR UTAMA */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <Link to="/" className="flex items-center">
             <img 
               src={oemahLogo} 
               alt="Oemah Frozen" 
               className="h-12 w-auto object-contain" 
             />
          </Link>

          <div className="flex items-center gap-6">
            <Link to="/" className="font-bold text-gray-700 hover:text-blue-600">BERANDA</Link>
            <Link to="/products" className="font-bold text-gray-700 hover:text-blue-600">PRODUK</Link>
            <Link to="/about" className="font-bold text-gray-700 hover:text-blue-600">TENTANG KAMI</Link>
          </div>

          <div className="flex items-center gap-4">
            <button onClick={() => setIsDrawerOpen(true)} className="relative p-2 text-gray-700 hover:text-blue-600">
              <FaShoppingCart size={20} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                  {totalItems}
                </span>
              )}
            </button>
            <Link to="/login" className="text-gray-700 hover:text-blue-600">
              <FaUserCircle size={24} />
            </Link>
          </div>
        </div>
      </nav>

      <CartDrawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />
    </>
  );
}