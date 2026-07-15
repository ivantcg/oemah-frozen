import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AddEditProduct({ setProducts, products }) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('Indomina');
  const [image, setImage] = useState(null);
  const navigate = useNavigate();

  const handleImageChange = (e) => {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onloadend = () => {
      // Mengubah gambar menjadi string Base64 yang bisa disimpan di localStorage
      setImage(reader.result);
    };
    reader.readAsDataURL(file);
  }
};

  const handleSubmit = (e) => {
    e.preventDefault();
    const newProduct = {
      id: Date.now(), // ID unik berdasarkan waktu
      name,
      price: Number(price),
      image: '/placeholder.png', // Atau upload gambar
      category: category,
    };
    setProducts((prev) => {
      const updated = [...prev, newProduct];
      console.log("Daftar produk setelah update:", updated);
      return updated;
  }); 
  navigate('/admin/dashboard');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-sm max-w-lg">
      <h2 className="text-xl font-bold mb-4">Tambah Produk Baru</h2>
      
      <input className="w-full p-2 border mb-3 rounded" placeholder="Nama Produk" onChange={(e) => setName(e.target.value)} required />
      <input className="w-full p-2 border mb-3 rounded" type="number" placeholder="Harga" onChange={(e) => setPrice(e.target.value)} required />

      {/* Dropdown Kategori */}
      <div className="mb-4">
        <label className="block text-sm font-bold mb-2">Kategori:</label>
        <select 
          className="w-full p-2 border rounded" 
          value={category} 
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="Indomina">Indomina</option>
          <option value="Hemato">Hemato</option>
          <option value="Lainnya">Lainnya</option>
        </select>
      </div>
      
      <div className="mb-4">
        <label className="block text-sm font-bold mb-2">Upload Gambar:</label>
        <input type="file" accept="image/*" onChange={handleImageChange} className="w-full" />
      </div>

      <button className="w-full bg-green-600 text-white py-2 rounded font-bold hover:bg-green-700">Simpan Produk</button>
    </form>
  );
}