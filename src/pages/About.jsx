import React from 'react';
import bannerResmi from '../assets/banner Oemah.jpeg'; // Pastikan path benar
import indominaLogo from '../assets/logoind.png';

export default function About() {
  return (
    <div className="max-w-4xl mx-auto py-12 px-4 md:px-8 font-sans">
      
      {/* Judul Halaman */}
      <div className="text-center mb-10">
        <h1 className="text-4xl from-neutral-700 font-bold text-blue-950 mb-4">Tentang Oemah Frozen</h1>
        <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
      </div>

      {/* Banner Utama */}
      <div className="mb-12 overflow-hidden rounded-[2rem] shadow-2xl border border-gray-100">
        <img src={bannerResmi} alt="Banner Resmi Oemah Frozen" className="w-full h-auto object-cover" />
      </div>

      {/* Konten Deskripsi Lengkap */}
      <div className="bg-white p-8 md:p-12 rounded-[2rem] shadow-sm border border-slate-100 space-y-8 mb-8">
        
        <section>
          <h2 className="text-2xl font-bold text-blue-950 mb-4 from-neutral-700">Solusi Kuliner Praktis & Berkualitas</h2>
          <p className="text-gray-600 leading-relaxed">
            Oemah Frozen hadir sebagai destinasi utama bagi keluarga Indonesia yang mengutamakan kualitas, keamanan, dan kepraktisan. 
            Kami mengkurasi produk makanan beku terbaik dengan standar 100% Halal untuk ketenangan pikiran keluarga Anda.
          </p>
        </section>

        <section className="bg-blue-50/50 p-8 rounded-[2rem] text-center border border-blue-100 mt-8">
            <h3 className="from-neutral-700 text-xl font-bold text-blue-950 mb-6">Mitra Resmi Kami</h3>
            <div className="flex flex-col md:flex-row justify-center items-center gap-6">
                <p className="text-gray-600 font-sans italic">
                Oemah Frozen adalah mitra resmi distributor produk berkualitas dari:
                </p>
                <img 
                src={indominaLogo} 
                alt="Indomina" 
                className="h-12 w-auto object-contain hover:scale-105 transition-transform duration-300" 
                />
            </div>
            </section>

        <section>
          <h2 className="text-2xl font-bold text-blue-950 mb-4 from-neutral-700">Filosofi Produk Kami</h2>
          <ul className="list-disc list-inside text-gray-600 leading-relaxed space-y-2">
            <li><strong>Premium Protein:</strong> Nugget ayam crispy, sosis sapi smoky premium, hingga bakso sapi kenyal yang diproses dengan teknologi <em>flash-freezing</em> untuk mengunci nutrisi.</li>
            <li><strong>Ready-to-Cook:</strong> Solusi bagi ibu rumah tangga, pebisnis kuliner, dan mahasiswa yang membutuhkan waktu penyajian singkat namun tetap lezat.</li>
            <li><strong>Stabilitas Kualitas:</strong> Produk tersimpan dalam suhu terjaga -18°C, menjamin tekstur dan kesegaran prima hingga sampai di meja makan Anda.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-blue-950 mb-4 from-neutral-700">Lokasi Kami</h2>
          <p className="text-gray-600 mb-6">
            Kunjungi toko fisik kami di <strong>Perum Karina Gg Flamboyan,Karangtengah, Kaliwungu</strong>. Kami siap melayani kebutuhan konsumsi rumah tangga maupun bisnis kuliner Anda dengan standar kesegaran terbaik.
          </p>
          
          {/* Integrasi Google Maps */}
          <div className="w-full h-[400px] rounded-[1.5rem] overflow-hidden shadow-lg border-4 border-white">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d296.8443906258328!2d110.24774102902921!3d-6.949763044536777!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e705f1ae0fd893f%3A0x6a8d2773ef81f445!2sOemah%20Frozen!5e1!3m2!1sid!2sid!4v1783488641033!5m2!1sid!2sid" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </section>
      </div>
    </div>
  );
}