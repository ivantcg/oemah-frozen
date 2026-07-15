import { Link } from 'react-router-dom';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import { applyPlugin } from 'jspdf-autotable';
applyPlugin(jsPDF);

export default function AdminDashboard({ orders = [], setOrders }) {

  // Fungsi mengubah status pesanan (Fitur C)
  const updateStatus = (orderId, newStatus) => {
    setOrders(prevOrders => 
      prevOrders.map(order => 
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
  };

  // Fungsi Kirim Nota Digital Otomatis ke WhatsApp (Fitur B)
  const handleKirimWA = (order) => {
    const phone = order.customerPhone.replace(/^0/, '62');
    const listBelanja = order.items.map(i => `• ${i.name} (${i.qty}x)`).join('%0A');
    
    const pesan = `Halo Kak *${order.customerName}*, Terima kasih telah memesan di *Oemah Frozen*!%0A%0A` +
                  `Berikut rincian pesanan Anda:%0A` +
                  `*Invoice:* ${order.id}%0A` +
                  `*Status Saat Ini:* ${order.status}%0A%0A` +
                  `*Detail Belanja:*%0A${listBelanja}%0A%0A` +
                  `*Total Akhir: Rp ${order.total.toLocaleString('id-ID')}*%0A%0A` +
                  `Pesanan sedang diproses. Silakan hubungi nomor ini jika ada kendala pengiriman. Terima kasih!`;
                  
    // Konversi nomor 08xx ke format internasional 628xx untuk tautan WhatsApp
    const formattedPhone = order.customerPhone.replace(/^0/, '62');
    window.open(`https://wa.me/${formattedPhone}?text=${pesan}`, '_blank');

    console.log("Data diterima di Dashboard:", orders);
  };

  const hapusPesanan = (orderId) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus pesanan ini?")) {
      const updatedOrders = orders.filter(order => order.id !== orderId);
      setOrders(updatedOrders);
      localStorage.setItem("myOrders", JSON.stringify(updatedOrders));
    }
  };

  const generatePDF = (order) => {
    const doc = new jsPDF();

    // 1. HEADER (Dua Kolom: Kiri Logo/Nama, Kanan Invoice)
    doc.setFont("helvetica", "bold");
    doc.setTextColor(30, 64, 175); // Navy Blue
    doc.setFontSize(22);
    doc.text("OEMAH FROZEN", 20, 20);
    
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text("Solusi Frozen Food Berkualitas", 20, 26);

    doc.setFont("helvetica", "bold");
    doc.setTextColor(30, 64, 175);
    doc.setFontSize(14);
    doc.text("INVOICE PESANAN", 190, 20, { align: 'right' });
    doc.setFontSize(10);
    doc.text("CS: 0812-xxxx-xxxx", 190, 26, { align: 'right' });

    // 2. METADATA (Boxed/Grouping)
    doc.setFillColor(243, 244, 246); // Light gray box
    doc.rect(20, 35, 170, 15, 'F');
    doc.setTextColor(55, 65, 81);
    doc.setFont("helvetica", "bold");
    doc.text(`No. Invoice: ${order.id}`, 25, 42);
    doc.text(`Tanggal: ${order.date}`, 25, 47);
    doc.text(`Pelanggan: ${order.customerName}`, 110, 42);
    doc.text(`Status: ${order.status}`, 110, 47);

  // 3. TABEL PESANAN (Zebra Striping & Styling)
  const tableData = order.items.map(item => [
    item.name,
    item.quantity || 1,
    `Rp ${item.price.toLocaleString('id-ID')}`,
    `Rp ${(item.price * (item.quantity || 1)).toLocaleString('id-ID')}`
  ]);

  doc.autoTable({
    startY: 55,
    head: [['Nama Produk', 'Qty', 'Harga Satuan', 'Total']],
    body: tableData,
    theme: 'striped',
    headStyles: { fillColor: [30, 64, 175], textColor: 255 }, // Navy Blue Header
    alternateRowStyles: { fillColor: [239, 246, 255] }, // Soft Blue Zebra
    columnStyles: { 1: { halign: 'center' }, 2: { halign: 'right' }, 3: { halign: 'right' } }
  });

  // 4. TOTAL & FOOTER
  const finalY = doc.lastAutoTable.finalY + 10;
  
  // Kotak Total Bayar
  doc.setFillColor(30, 64, 175);
  doc.rect(130, finalY, 60, 10, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.text(`TOTAL: Rp ${order.total.toLocaleString('id-ID')}`, 187, finalY + 7, { align: 'right' });

  // Footer Pesan
  doc.setTextColor(100, 100, 100);
  doc.setFontSize(9);
  doc.setFont("helvetica", "italic");
  doc.text("Catatan: Segera simpan di dalam freezer/pembeku setelah produk tiba.", 20, finalY + 25);

  doc.save(`Nota_${order.id}.pdf`);
};

  return (
    <div className="p-6 md:p-10 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-extrabold text-slate-900 mb-8">Panel Manajemen Pesanan</h1>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-900 text-white text-sm font-bold">
                  <th className="p-4">Tanggal & Invoice</th>
                  <th className="p-4">Pelanggan</th>
                  <th className="p-4">Detail Produk</th> {/* Kolom Baru */}
                  <th className="p-4">Total</th>
                  <th className="p-4 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm">
                {orders.length > 0 ? (
                  orders.map((order, index) => (
                    <tr key={`${order.id}-${index}`} className="hover:bg-slate-50/50">
                      <td className="p-4">
                        <span className="font-mono font-bold block text-slate-700">{order.id}</span>
                        <span className="text-xs text-gray-400">{order.date}</span>
                      </td>
                      <td className="p-4">
                        <span className="font-semibold block">{order.customerName}</span>
                        <span className="text-xs text-gray-500">{order.customerPhone}</span>
                      </td>
                      {/* DETAIL PRODUK */}
                      <td className="p-4">
                        <ul className="text-xs list-disc pl-4 text-slate-600">
                          {order.items && order.items.map((item, i) => (
                            <li key={i}>{item.name} ({item.quantity || 1}x)</li>
                          ))}
                        </ul>
                      </td>
                      <td className="p-4 font-bold">
                        Rp {order.total ? order.total.toLocaleString('id-ID') : '0'}
                      </td>
                      <td className="p-4 text-center">
                        <button 
                          onClick={() => handleKirimWA(order)}
                          className="bg-emerald-600 text-white px-4 py-2 rounded-xl text-xs font-bold"
                        >
                          📲 Kirim Nota WA
                        </button>
                        <button 
                          onClick={() => generatePDF(order)} // Pastikan ini ada
                          className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-xl text-xs font-bold"
                        >
                          📄 PDF
                        </button>
                        <button 
                          onClick={() => hapusPesanan(order.id)} 
                          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold transition-all"
                        >
                          🗑️ Hapus
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr><td colSpan="5" className="p-10 text-center">Belum ada pesanan.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}