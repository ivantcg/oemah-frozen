import { useContext, useState } from 'react';
import { CartContext } from '../../context/CartContext';
import { FaTrash, FaPlus, FaMinus, FaWhatsapp } from 'react-icons/fa';

export default function Checkout({ processOrder }) {
  const { cartItems, updateQuantity, removeFromCart } = useContext(CartContext);
  const [note, setNote] = useState("");
  
  const [formData, setFormData] = useState({
    nama: '',
    jalan: '',
    kecamatan: '',
    kabupaten: '',
    noHp: ''
  });
  
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = 1000;
  const total = subtotal + shipping;

  const handleBuatPesanan = () => {
    // 1. Validasi Input
    if (!formData.nama || !formData.jalan || !formData.kecamatan || !formData.kabupaten || !formData.noHp) {
      alert("Mohon lengkapi data pembeli dan alamat pengiriman!");
      return;
    }

    // 2. Siapkan data untuk Admin Dashboard
    const orderData = {
    id: `INV-${Date.now()}`, // ID Unik
    customerName: formData.nama,
    customerPhone: formData.noHp,
    items: cartItems,
    total: total,
    status: 'Diproses',
    date: new Date().toLocaleDateString('id-ID')
  };
    <input 
      type="tel" 
      placeholder="Nomor WhatsApp (Contoh: 0812...)" 
      className="w-full p-3 border rounded-xl mb-3" 
      onChange={(e) => setFormData({...formData, noHp: e.target.value})} 
    />

    // 3. Simpan ke sistem (Pemicu agar muncul di AdminDashboard)
    if (processOrder) {
      processOrder(orderData);
    }

    // 4. Buat format pesan untuk WhatsApp
    const orderDetails = cartItems
      .map((item) => `• ${item.name} (${item.quantity}x) = Rp ${(item.price * item.quantity).toLocaleString('id-ID')}`)
      .join('\n');
    
    const alamatLengkap = `${formData.jalan}, Kec. ${formData.kecamatan}, ${formData.kabupaten}`;
    
    const message = `Halo Oemah Frozen, saya telah membuat pesanan baru:\n\n` +
      `*Invoice: ${orderData.id}*\n\n` +
      `${orderDetails}\n\n` +
      `Subtotal: Rp ${subtotal.toLocaleString('id-ID')}\n` +
      `Biaya Kirim: Rp ${shipping.toLocaleString('id-ID')}\n\n` +
      `Catatan: ${note || '-'}\n\n` +
      `Data Pembeli:\nNama: ${formData.nama}\nAlamat: ${alamatLengkap}\n\n` +
      `*Total Bayar: Rp ${total.toLocaleString('id-ID')}*`; 
      
    // 5. Buka WhatsApp
    const whatsappURL = `https://wa.me/6283842930689?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank');
  };

  if (cartItems.length === 0) {
    return <div className="text-center py-20 text-slate-500">Keranjang masih kosong. Yuk belanja dulu!</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Kolom Kiri: Pesanan */}
      <div className="lg:col-span-2 space-y-6">
        <h2 className="text-2xl font-extrabold text-blue-950">Pesanan Anda</h2>
        {cartItems.map((item) => (
          <div key={item.id} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
            <img src={item.image} alt={item.name} className="w-20 h-20 rounded-xl object-cover" />
            <div className="flex-grow">
              <h3 className="font-bold text-blue-950">{item.name}</h3>
              <p className="text-blue-600 font-bold">Rp {item.price.toLocaleString('id-ID')}</p>
            </div>
            <div className="flex items-center gap-3 bg-gray-100 p-2 rounded-lg">
              <button onClick={() => updateQuantity(item.id, -1)} className="p-1"><FaMinus size={12}/></button>
              <span className="font-bold w-6 text-center">{item.quantity}</span>
              <button onClick={() => updateQuantity(item.id, 1)} className="p-1"><FaPlus size={12}/></button>
            </div>
            <button onClick={() => removeFromCart(item.id)} className="text-red-400 p-2"><FaTrash /></button>
          </div>
        ))}

        {/* Input Data */}
        <div className="bg-white p-6 rounded-2xl border">
          <h3 className="font-bold mb-3">Data Pengiriman</h3>
          <input type="text" placeholder="Nama Lengkap" className="w-full p-3 border rounded-xl mb-3" onChange={(e) => setFormData({...formData, nama: e.target.value})} />
          <input type="text" placeholder="Jalan/Desa" className="w-full p-3 border rounded-xl mb-3" onChange={(e) => setFormData({...formData, jalan: e.target.value})} />
          <input type="text" placeholder="Kecamatan" className="w-full p-3 border rounded-xl mb-3" onChange={(e) => setFormData({...formData, kecamatan: e.target.value})} />
          <input type="text" placeholder="Kabupaten" className="w-full p-3 border rounded-xl mb-3" onChange={(e) => setFormData({...formData, kabupaten: e.target.value})} />
          <input 
            type="text" 
            placeholder="Nomor WhatsApp" 
            className="w-full p-3 border rounded-xl mb-3" 
            onChange={(e) => setFormData({...formData, noHp: e.target.value})} 
          />
        </div>
      </div>

      {/* Kolom Kanan: Ringkasan & Tombol */}
      <div className="bg-blue-950 text-white p-8 rounded-3xl h-fit">
        <h3 className="font-bold text-lg mb-6">Ringkasan Pembayaran</h3>
        <div className="space-y-4 mb-8">
          <div className="flex justify-between"><span>Subtotal</span><span>Rp {subtotal.toLocaleString('id-ID')}</span></div>
          <div className="flex justify-between"><span>Biaya Kirim</span><span>Rp {shipping.toLocaleString('id-ID')}</span></div>
          <hr className="border-blue-800" />
          <div className="flex justify-between font-extrabold text-xl"><span>Total</span><span>Rp {total.toLocaleString('id-ID')}</span></div>
        </div>
        <button 
          onClick={handleBuatPesanan}
          className="w-full bg-green-500 text-white font-extrabold py-4 rounded-xl hover:bg-green-600 flex items-center justify-center gap-2"
        >
          <FaWhatsapp size={20} /> Buat Pesanan & Chat WA
        </button>
      </div>
    </div>
  );
}