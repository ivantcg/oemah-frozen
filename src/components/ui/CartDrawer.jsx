import { useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CartContext } from '../../context/CartContext';
import { FaTimes, FaTrash } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

export default function CartDrawer({ isOpen, setIsOpen }) {
  const { cartItems, removeFromCart } = useContext(CartContext);
  const navigate = useNavigate();
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay gelap di belakang */}
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 0.5 }} 
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black z-40"
          />
          
          {/* Kotak Laci (Drawer) dengan animasi slide yang lebih halus */}
          <motion.div 
            initial={{ x: '100%' }} 
            animate={{ x: 0 }} 
            exit={{ x: '100%' }}
            // Menambahkan transisi spring untuk efek slide yang tidak kaku
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-sm bg-white shadow-2xl z-50 p-6 flex flex-col"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">Keranjang Anda</h2>
              <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <FaTimes />
              </button>
            </div>

            <div className="flex-grow overflow-y-auto space-y-4">
              {cartItems.length > 0 ? (
                cartItems.map(item => (
                  <div key={item.id} className="flex gap-4 items-center border-b pb-4">
                    <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover" />
                    <div className="flex-grow">
                      <p className="font-bold text-sm">{item.name}</p>
                      <p className="text-blue-600 font-bold text-xs">
                        {item.quantity} x Rp {item.price.toLocaleString('id-ID')}
                      </p>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="text-red-400 hover:text-red-600 p-2">
                      <FaTrash />
                    </button>
                  </div>
                ))
              ) : (
                <div className="text-center py-20 text-gray-500">Keranjang masih kosong</div>
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="pt-6 border-t mt-4">
                <div className="flex justify-between font-bold text-lg mb-4">
                  <span>Total</span>
                  <span>Rp {subtotal.toLocaleString('id-ID')}</span>
                </div>
                <button 
                  onClick={() => { setIsOpen(false); navigate('/checkout'); }}
                  className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg"
                >
                  Checkout Sekarang
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}