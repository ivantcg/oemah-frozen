import { FaPlus } from 'react-icons/fa';
import { useContext } from 'react';
import { CartContext } from '../../context/CartContext';
import toast, { Toaster } from 'react-hot-toast'; // Import toast

export default function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  const handleAdd = () => {
    addToCart(product);
    // Notifikasi yang muncul di pojok kanan bawah
    toast.success(`${product.name} ditambahkan!`, {
      position: 'bottom-right',
      style: { borderRadius: '1rem', background: '#333', color: '#fff' },
    });
  };

  return (
    <div className="bg-white rounded-3xl p-4 shadow-sm border border-slate-100 flex flex-col h-full relative">
      <div className="relative overflow-hidden rounded-2xl mb-4">
        <img src={product.image} alt={product.name} className="w-full aspect-square object-cover" />
      </div>
      
      <h3 className="font-bold text-blue-950 text-sm md:text-base line-clamp-1">{product.name}</h3>
      <p className="text-blue-600 font-extrabold text-lg mt-1 mb-4">Rp {product.price.toLocaleString('id-ID')}</p>

      {/* Tombol + */}
      <button 
        onClick={handleAdd}
        className="mt-auto w-full bg-blue-600 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition-all"
      >
        <FaPlus size={14} /> Tambah
      </button>

      <Toaster /> {/* Pastikan Toaster dipasang di sini */}
    </div>
  );
}