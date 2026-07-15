import { useState } from 'react';

export default function Profile({ orders = [] }) {
  // Simulasi user login (nanti disesuaikan dengan data auth/context Anda)
  const user = {
    name: "Pelanggan Setia Oemah Frozen",
    phone: "08123456789",
    email: "pembeli@gmail.com"
  };

  // Filter pesanan khusus untuk user ini berdasarkan nomor teleponnya
  const myOrders = orders.filter(order => order.customerPhone === user.phone);
  const [selectedInvoice, setSelectedInvoice] = useState(null);

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 min-h-screen bg-gray-50/30">
      {/* Informasi Profil */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm mb-8 flex items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-2xl font-bold">
          {user.name.charAt(0)}
        </div>
        <div>
          <h2 className="text-xl font-bold text-blue-950">{user.name}</h2>
          <p className="text-gray-500 text-sm">{user.phone} • {user.email}</p>
        </div>
      </div>

      {/* Daftar Riwayat Pesanan */}
      <h3 className="text-lg font-bold text-blue-950 mb-4">Riwayat Pesanan Anda</h3>
      <div className="space-y-4">
        {myOrders.length > 0 ? (
          myOrders.map((order) => (
            <div key={order.id} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex flex-col md:flex-row justify-between md:items-center gap-4">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <span className="font-mono text-sm font-bold text-gray-700">{order.id}</span>
                  <span className={`text-xs px-2.5 py-1 rounded-full font-bold ${
                    order.status === 'Diproses' ? 'bg-amber-100 text-amber-700' :
                    order.status === 'Dikirim' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'
                  }`}>
                    {order.status}
                  </span>
                </div>
                <p className="text-xs text-gray-400">{order.date}</p>
                <p className="text-sm font-semibold text-blue-600 mt-1">Rp {order.total.toLocaleString('id-ID')}</p>
              </div>

              <button 
                onClick={() => setSelectedInvoice(order)}
                className="text-sm font-bold text-blue-600 hover:text-blue-700 border border-blue-200 px-4 py-2 rounded-xl hover:bg-blue-50/50 transition-colors self-start md:self-auto"
              >
                Lihat Detail Nota
              </button>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500 py-10">Belum ada riwayat transaksi belanja.</p>
        )}
      </div>

      {/* Modal Detail Nota untuk Sisi Pelanggan */}
      {selectedInvoice && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white p-6 rounded-3xl max-w-sm w-full shadow-2xl animate-in fade-in zoom-in duration-200">
            <h4 className="text-center font-black text-xl text-blue-950 mb-1">OEMAH FROZEN</h4>
            <p className="text-center text-xs text-gray-400 mb-4">{selectedInvoice.id} • {selectedInvoice.date}</p>
            
            <div className="border-t border-b border-dashed border-gray-200 py-3 my-3 space-y-2">
              {selectedInvoice.items.map((item, idx) => (
                <div key={idx} className="flex justify-between text-sm text-gray-600">
                  <span>{item.name} (x{item.qty})</span>
                  <span>Rp {(item.price * item.qty).toLocaleString('id-ID')}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-between font-extrabold text-blue-950 text-base mb-6">
              <span>Total Belanja</span>
              <span>Rp {selectedInvoice.total.toLocaleString('id-ID')}</span>
            </div>

            <button 
              onClick={() => setSelectedInvoice(null)}
              className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-xl font-bold transition-colors"
            >
              Tutup Nota
            </button>
          </div>
        </div>
      )}
    </div>
  );
}