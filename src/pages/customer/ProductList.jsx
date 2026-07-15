import { useState, useContext } from 'react';
import { CartContext } from '../../context/CartContext';

export default function ProductList({ products = [] }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('Indomina'); 
  const { addToCart } = useContext(CartContext);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // LOGIKA FILTER YANG SUDAH DIPERBAIKI (TOLERAN TERHADAP DATA LAMA)
  const filteredProducts = products.filter((product) => {
    // Normalisasi: Ubah ke lowercase, hilangkan spasi depan-belakang, dan tangani undefined
    const category = (product.category || "").toString().trim().toLowerCase();
    const name = (product.name || "").toString().toLowerCase();
    
    // Normalisasi kategori aktif
    const activeCat = activeCategory.trim().toLowerCase();
    const search = (searchTerm || "").toLowerCase();

    // Lakukan perbandingan setelah normalisasi
    const matchCategory = category === activeCat;
    const matchSearch = name.includes(search);
    
    return matchCategory && matchSearch;
  });

  // DEBUG: Jika masih kosong, buka F12 dan lihat Console
  console.log("DEBUG - Kategori Aktif:", activeCategory);
  console.log("DEBUG - Jumlah Produk Diterima:", products.length);
  console.log("DEBUG - Produk yang Lolos Filter:", filteredProducts.length);

  return (
    <div className="w-full min-h-screen bg-gray-50/50 pb-20 pt-10">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <h1 className="text-3xl font-extrabold text-blue-950">Semua Produk</h1>
          <input
            type="text"
            placeholder="Cari nugget, sosis..."
            className="w-full md:w-80 px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-600 shadow-sm"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Tab Kategori */}
        <div className="flex gap-8 mb-8 border-b border-gray-200 pb-2">
          {['Indomina', 'Hemato', 'Lainnya'].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-lg font-bold transition-all ${
                activeCategory === cat ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-blue-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid Produk */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div key={product.id} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col">
                <div 
                  className="w-full aspect-square mb-3 overflow-hidden rounded-xl bg-gray-100 cursor-pointer"
                  onClick={() => setSelectedProduct(product)} 
                >
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover"
                    onError={(e) => { e.target.onerror = null; e.target.src = '/placeholder.png'; }} 
                  />
                </div>
                
                <h3 className="font-bold text-blue-950 text-sm md:text-base line-clamp-1">{product.name}</h3>
                <p className="text-gray-500 text-xs mt-1 mb-2 line-clamp-2 italic h-8">
                  {product.description || "Deskripsi belum tersedia."}
                </p>
                <p className="text-blue-600 font-extrabold text-lg mt-auto mb-4">
                  Rp {product.price.toLocaleString('id-ID')}
                </p>
                
                <button 
                    onClick={() => addToCart(product)}
                    className="w-full bg-blue-600 text-white py-2.5 rounded-xl font-bold hover:bg-blue-700 transition-colors"
                >
                    + Tambah
                </button>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-20">
              <p className="text-gray-500 font-bold">Produk tidak ditemukan di kategori ini.</p>
              <button 
                onClick={() => { localStorage.clear(); window.location.reload(); }}
                className="mt-4 text-blue-600 underline"
              >
                Klik di sini jika produk tetap tidak muncul (Reset Data)
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Modal Detail tetap sama... */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white p-6 rounded-3xl max-w-sm w-full shadow-2xl">
            <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-48 object-cover rounded-xl mb-4" />
            <h2 className="text-2xl font-bold text-blue-950 mb-2">{selectedProduct.name}</h2>
            <p className="text-gray-600 mb-6">{selectedProduct.description}</p>
            <div className="flex gap-4">
              <button onClick={() => setSelectedProduct(null)} className="w-full bg-gray-200 py-3 rounded-xl font-bold">Tutup</button>
              <button onClick={() => { addToCart(selectedProduct); setSelectedProduct(null); }} className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold">Tambah</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}