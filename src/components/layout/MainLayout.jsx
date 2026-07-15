import { useContext, useState } from 'react';
import { CartContext } from '../../context/CartContext';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { FaShoppingCart, FaUserCircle, FaWhatsapp, FaFacebook, FaInstagram, FaLinkedin, FaTiktok, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import CartDrawer from '../ui/CartDrawer';
import oemahLogo from '../../assets/logo.png';
import { GiShrimp, GiFishCooked, GiCrab, GiSnail } from 'react-icons/gi';

export default function MainLayout() {
  const { cartItems } = useContext(CartContext);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const navigate = useNavigate();
  
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-800">
      
      {/* 1. TOP BAR (Merah sesuai referensi) */}
      <div className="bg-sky-500 py-2">
        <div className="container mx-auto px-4 flex justify-start gap-6 text-white">
          <Link to="/products"><GiShrimp size={20} /></Link>
          <Link to="/products"><GiFishCooked size={20} /></Link>
          <Link to="/products"><GiCrab size={20} /></Link>
          <Link to="/products"><GiSnail size={20} /></Link>
        </div>
      </div>

      {/* 2. NAVBAR (Putih) */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 md:px-8 py-4 flex items-center justify-between gap-6">
            <Link to="/" className="cursor-pointer hover:opacity-90 transition-opacity">
              <img src={oemahLogo} alt="Oemah Frozen" className="h-16 md:h-20 w-auto object-contain" />
            </Link>

            <nav className="hidden md:flex items-center gap-8 text-gray-700 font-bold uppercase tracking-wide">
                <Link to="/" className="hover:text-red-600">Beranda</Link>
                <Link to="/products" className="hover:text-red-600">Produk</Link>
                <Link to="/about" className="hover:text-red-600">Tentang Kami</Link>
            </nav>

            <div className="flex items-center gap-4 text-gray-500">
              <button onClick={() => setIsDrawerOpen(true)} className="relative p-2 hover:text-red-600 transition-colors cursor-pointer">
                  <FaShoppingCart className="text-2xl" />
                  {totalItems > 0 && (
                  <span className="absolute top-0 right-0 bg-red-500 text-white text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full border border-white shadow-sm">
                      {totalItems}
                  </span>
                  )}
              </button>
              <Link to="/login" className="flex items-center gap-2 p-2 hover:text-red-600 transition-colors cursor-pointer">
                  <FaUserCircle className="text-2xl" />
              </Link>
            </div>
        </div>
      </header>

      <CartDrawer isOpen={isDrawerOpen} setIsOpen={setIsDrawerOpen} />

      <main className="flex-grow container mx-auto px-4 md:px-8 py-8">
        <Outlet />
      </main>

      {/* Floating Checkout Bar */}
      {cartItems.length > 0 && (
        <div className="fixed bottom-0 left-0 w-full bg-gray-800 text-white p-4 shadow-[0_-4px_20px_rgba(0,0,0,0.2)] z-40 flex justify-between items-center px-6 md:px-12">
            <div className="flex items-center gap-6">
                <button onClick={() => setIsDrawerOpen(true)} className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-lg text-sm font-semibold transition-all">Lihat Produk</button>
                <div>
                    <p className="text-[10px] text-gray-300 uppercase">Total Pembayaran</p>
                    <p className="font-extrabold text-lg">Rp {subtotal.toLocaleString('id-ID')}</p>
                </div>
            </div>
            <button onClick={() => navigate('/checkout')} className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-xl font-bold transition-all">Checkout</button>
        </div>
      )}

      {/* 3. FOOTER (Gelap/Hitam sesuai referensi) */}
      <footer className="bg-[#262626] text-gray-300 mt-auto">
        <div className="container mx-auto px-4 md:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h4 className="text-white font-bold mb-4 uppercase">Kontak</h4>
            <div className="space-y-3 text-sm">
              <p className="flex gap-2"><FaMapMarkerAlt className="mt-1" /> Oemah Frozen, Perum Karina Gg. Flamboyan</p>
              <p className="flex gap-2"><FaPhone className="mt-1" /><span>+62 838-4293-0689</span>
                  </p>
                  <p className="ml-6 mt-2">
                    +62 838-3848-4792
                  </p>
              <p className="flex gap-2"><FaEnvelope className="mt-1" /> -</p>
            </div>
          </div>
          <div>
          <h4 className="text-white font-bold mb-4 uppercase">Menu</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:text-white transition-colors">Beranda</Link>
            </li>
            <li>
              <Link to="/products" className="hover:text-white transition-colors">Daftar Produk</Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-white transition-colors">Tentang Kami</Link>
            </li>
          </ul>
        </div>
          <div>
            <h4 className="text-white font-bold mb-4 uppercase">Marketplace</h4>
            <div className="flex gap-2 text-2xl">
                {/* Ikon marketplace Anda */}
            </div>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4 uppercase">Oemah Group</h4>
            <img src={oemahLogo} alt="Logo" className="h-12 opacity-80" />
          </div>
        </div>
        <div className="bg-[#1a1a1a] text-center py-4 text-sm text-gray-500">
          Copyright © 2026 OemahFrozen. All rights reserved.
        </div>
      </footer>
    </div>
  );
}