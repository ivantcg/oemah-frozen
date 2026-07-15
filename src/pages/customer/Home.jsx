import React from 'react';
import { FaChevronRight } from 'react-icons/fa';
import { useNavigate, Link } from 'react-router-dom';
// IMPORT SWIPER
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

// PASTIKAN PATH GAMBAR BENAR
import CheeseDumpling from '../../assets/cheesedumpling.png';
import ChickenDumpling from '../../assets/chickendumpling.png';
import Kanzler from '../../assets/kanzler.jpg';
import Beef from '../../assets/beef.jpeg';
import halalLogo from '../../assets/halal.png'; // Tambahkan import ini
import heroImg from '../../assets/produk.png';   // Tambahkan import ini
import deliveryImg from '../../assets/produk 2.png'; // Tambahkan import ini
import freshImg from '../../assets/produk 3.png'; // Tambahkan import ini

const dummyProducts = [
  { id: 1, name: 'Fish Dumpling With Cheese Sauce 500 Gr', price: 26000, image: CheeseDumpling, category: 'Indomina' },
  { id: 2, name: 'Kanzler Nugget 450 Gr', price: 42500, image: Kanzler, category: 'Lainnya' },
  { id: 3, name: 'Chicken Dumpling 500 Gr', price: 26000, image: ChickenDumpling, category: 'Indomina' },
  { id: 4, name: 'Origin Beef Slice', price: 55000, image: Beef, category: 'Lainnya' },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="w-full pb-20 bg-gray-50/50 font-sans">
      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-8">
        
        {/* 1. HERO SLIDER LENGKAP */}
        <section className="pt-6">
          <Swiper
            modules={[Autoplay, Pagination]}
            slidesPerView={1}
            speed={1000}
            grabCursor={true}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            className="rounded-[2rem] shadow-xl"
          >
            {/* Slide 1 */}
            <SwiperSlide>
              <div className="relative h-[450px] w-full rounded-[2rem] overflow-hidden group">
                {/* Gambar dengan sedikit efek zoom saat hover */}
                <img 
                  src={heroImg} 
                  alt="Promo" 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                />
    
    {/* Overlay gelap yang lebih pekat agar teks terbaca jelas */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent p-12 flex flex-col justify-center">
                  <div className="max-w-xl space-y-4">
                    <h2 className="text-5xl font-extrabold text-white font-sans leading-tight tracking-wide">
                      Sosis & Nugget <br/> Premium Pilihan
                    </h2>
                    <p className="text-gray-200 text-lg font-sans max-w-md">
                      Nikmati kualitas bahan pilihan dengan standar higienis untuk hidangan keluarga yang sehat dan lezat.
                    </p>
                    <Link 
                      to="/products" 
                      className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-full font-bold transition-all shadow-lg mt-4 inline-block w-fit"
                    >
                      Beli Sekarang
                    </Link>
                  </div>
                </div>
              </div>
            </SwiperSlide>

            {/* Slide 2: Kualitas Premium */}
            <SwiperSlide>
              <div className="relative h-[450px] w-full rounded-[2rem] overflow-hidden group">
                <img src={deliveryImg} alt="Kualitas Premium" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/80 to-transparent p-12 flex flex-col justify-center">
                  <h2 className="text-5xl font-extrabold text-white mb-2 font-sans">Kualitas Premium</h2>
                  <p className="text-white text-lg max-w-sm mb-4 font-inter">
                    Dipilih dari bahan terbaik untuk hidangan keluarga yang sehat dan lezat.
                  </p>
                  <Link 
                      to="/products" 
                      className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-full font-bold transition-all shadow-lg mt-4 inline-block w-fit"
                    >
                      Beli Sekarang
                    </Link>
                </div>
              </div>
            </SwiperSlide>

            {/* Slide 3: Pasti Fresh (Pembaruan) */}
            <SwiperSlide>
              <div className="relative h-[450px] w-full rounded-[2rem] overflow-hidden group">
                <img src={freshImg} alt="Pasti Fresh" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-transparent p-12 flex flex-col justify-center">
                  <h2 className="text-5xl font-extrabold text-white mb-2 font-sans">Pasti Fresh</h2>
                  <p className="text-white text-lg max-w-sm font-inter">
                    Dipilih dan diproses dengan standar kesegaran tertinggi untuk menjamin rasa yang autentik.
                  </p>
                  <Link 
                      to="/products" 
                      className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-full font-bold transition-all shadow-lg mt-4 inline-block w-fit"
                    >
                      Beli Sekarang
                    </Link>
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
        </section>

        {/* 2. PRODUK TERPOPULER (Grid Statis) */}
        <section className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
          <div className="flex justify-between items-center mb-8">
            {/* Terapkan font-playfair di Judul Section */}
            <h2 className="text-3xl text-blue-950 from-neutral-700 tracking-wide">
              Rekomendasi Teratas
            </h2>
            {/* Terapkan font-inter di Tombol */}
            <button 
              onClick={() => navigate('/products')}
              className="text-blue-600 font-inter font-semibold hover:text-blue-700 flex items-center gap-1"
            >
              Lihat Semua <FaChevronRight className="text-sm" />
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {dummyProducts.map((product) => (
              <div key={product.id} className="group flex flex-col bg-white p-4 rounded-[1.5rem] border border-slate-100 shadow-[0_4px_15px_rgba(0,0,0,0.03)] hover:shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition-all duration-500 ease-in-out">
                {/* Gambar */}
                <div className="relative overflow-hidden rounded-[1rem] mb-5 aspect-square">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-in-out" 
                  />
                  
                  {/* Logo Halal (Posisi absolute: pojok kanan bawah gambar) */}
                  <div className="absolute bottom-3 right-3 p-1.5 rounded-lg shadow-sm">
                    <img 
                      src={halalLogo} 
                      alt="Halal Indonesia" 
                      className="h-8 w-8 object-contain" 
                    />
                  </div>
                </div>
                
                {/* Teks Judul: Menggunakan Playfair, Uppercase, warna lebih gelap */}
                <h3 className="text-blue-950 text-sm md:text-base from-neutral-700 font-bold uppercase tracking-wider mb-2 leading-snug line-clamp-2">
                  {product.name}
                </h3>
                
                {/* Teks Deskripsi: Menggunakan Inter, warna lembut, jarak baris renggang */}
                <p className="text-slate-500 text-xs md:text-sm font-inter leading-relaxed line-clamp-2">
                  {product.desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}