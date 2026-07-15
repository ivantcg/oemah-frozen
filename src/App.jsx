import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext'; 
import { useState, useEffect } from 'react'; 

// Import Gambar
import heroImg from './assets/odeng.png';
import deliveryImg from './assets/fishball.png';
import freshImg from './assets/bakso ikan.jpeg';
import CheeseDumpling from './assets/cheesedumpling.png';
import ChickenDumpling from './assets/chickendumpling.png';
import StikRasaKepiting from './assets/stikkepiting.jpeg';
import StikSalmon from './assets/stiksalmon.jpeg';
import Otak from './assets/otak-otak.jpeg';
import Scallop from './assets/Scallop.jpeg';
import Tempura from './assets/Tempura.jpeg';
import Bolado from './assets/Bolado.png';
import Chikuwa from './assets/chikuwa.png';
import EkorUdang from './assets/ekor udang.png';
import CumiFlower from './assets/cumi flower.png';
import SiomayUdang from './assets/siomay udang.png';
import KakiNaga from './assets/Kakinaga.png';
import BaksoMix from './assets/baksomix.png';
import FBCartoon from './assets/fbcartoon.png';
import Sosis30 from './assets/sosis 30.jpg';
import Sosis40 from './assets/sosis 30.jpg';
import Sosis500 from './assets/sosis 500.png';
import Nugget250 from './assets/nugget 250.jpeg';
import Nugget500 from './assets/nugget 500.jpeg';
import Kornet from './assets/kornetngetop.jpg';
import Richeese from './assets/nugetricheese.jpg';
import Kentaki from './assets/kentaki.jpeg';
import Bakpao from './assets/bakpao.jpeg';
import Kentang from './assets/kentang.jpeg';
import MS from './assets/miesosis.jpeg';
import Beef from './assets/beef.jpeg';
import Singkong from './assets/singkong.jpeg';
import Cireng from './assets/cireng.jpeg';
import Kanzler from './assets/kanzler.jpg';

// Import Halaman
import Login from './pages/auth/Login';
import MainLayout from './components/layout/MainLayout';
import Home from './pages/customer/Home';
import Profile from './pages/customer/Profile';
import ProductList from './pages/customer/ProductList';
import Checkout from './pages/customer/Checkout';
import About from './pages/About';
import AdminLayout from './pages/admin/AdminLayout'; 
import AdminDashboard from './pages/admin/AdminDashboard';
import AddEditProduct from './pages/admin/AddEditProduct';

function App() {
  const [orders, setOrders] = useState(() => {
  const savedOrders = localStorage.getItem("myOrders");
  return savedOrders ? JSON.parse(savedOrders) : [];
});
  // Ambil data dari localStorage saat aplikasi pertama kali dimuat
  const [products, setProducts] = useState(() => {
    const savedProducts = localStorage.getItem("myProducts");
    if (savedProducts) return JSON.parse(savedProducts);

    const initialProducts = [
    { id: 1, name: 'Kue Ikan Odeng 500 Gr', price: 24500, image: heroImg, category: 'Indomina', 
      description: 'Odeng Indomina terbuat dari surimi ikan berkualitas yang diproses secara higienis sehingga menghasilkan tekstur kenyal dan cita rasa gurih. Mudah diolah menjadi berbagai hidangan, mulai dari kuah hangat, tumisan, hingga aneka menu bakar. Cocok untuk melengkapi menu keluarga setiap hari.' },
    { id: 2, name: 'Original Fish Ball 500 Gr', price: 19500, image: deliveryImg, category: 'Indomina',
      description: 'Bakso Ikan Original Indomina merupakan olahan surimi ikan berkualitas dengan tekstur yang kenyal serta rasa gurih yang alami. Fleksibel untuk berbagai kreasi masakan, baik sebagai isian sup, camilan goreng, maupun hidangan bakar. Solusi praktis untuk menyajikan menu lezat dan berkualitas di setiap kesempatan.'
     },
    { id: 3, name: 'Bakso Ikan Rasa Udang 500 Gr', price: 25500, image: freshImg, category: 'Indomina',
      description: 'Bakso ikan berbahan surimi pilihan dengan cita rasa udang yang gurih dan tekstur kenyal. Cocok disajikan dalam sup, mie, atau digoreng sebagai camilan favorit.'
     },
    { id: 4, name: 'Fish Dumpling With Cheese Sauce 500 Gr', price: 26000, image: CheeseDumpling, category: 'Indomina',
      description: 'Dumpling ikan dengan isian saus keju yang lembut dan lumer di setiap gigitan. Nikmat direbus, dikukus, maupun digoreng sesuai selera.'
     },
    { id: 5, name: 'Chicken Dumpling 500 Gr', price: 26000, image: ChickenDumpling, category: 'Indomina',
      description: 'Dumpling berisi daging ayam yang gurih dengan kulit lembut dan tekstur kenyal. Praktis diolah menjadi hidangan kukus, rebus, atau goreng.'
     },
    { id: 6, name: 'Stik Rasa Kepiting 500 Gr', price: 23500, image: StikRasaKepiting, category: 'Indomina',
      description: 'Stik olahan surimi dengan cita rasa kepiting yang gurih dan tekstur kenyal. Cocok sebagai camilan, pelengkap masakan, maupun menu bakar.'
    },
    { id: 7, name: 'Stik Rasa Salmon 500 Gr', price: 23500, image: StikSalmon, category: 'Indomina',
      description: 'Olahan surimi berbentuk stik dengan rasa salmon yang lezat. Mudah diolah menjadi lauk, camilan, atau pelengkap berbagai hidangan.'
     },
    { id: 8, name: 'Otak-Otak Ikan 200 Gr', price: 9000, image: Otak, category: 'Indomina',
      description: 'Otak-otak berbahan surimi ikan berkualitas dengan rasa gurih dan tekstur lembut. Lezat dipanggang, digoreng, maupun direbus untuk berbagai sajian.'
     },
    { id: 9, name: 'Otak-Otak Ikan 500 Gr', price: 20000, image: Otak, category: 'Indomina',
      description: 'Otak-otak berbahan surimi ikan berkualitas dengan rasa gurih dan tekstur lembut. Lezat dipanggang, digoreng, maupun direbus untuk berbagai sajian.'
     },
    { id: 10, name: 'Scallop Mix Chicken 500 Gr', price: 22000, image: Scallop, category: 'Indomina',
      description: 'Perpaduan surimi ikan dan daging ayam dengan tambahan sayuran pilihan. Menghasilkan rasa gurih dan tekstur lembut yang cocok untuk lauk maupun camilan.'
     },
    { id: 11, name: 'Ikan Olahan Tempura Isi 500 Gr', price: 15000, image: Tempura, category: 'Indomina',
      description: 'Tempura ikan dengan tambahan potongan wortel yang memberikan rasa gurih dan nilai gizi lebih. Praktis disajikan sebagai lauk atau camilan keluarga.'
     },
    { id: 12, name: 'Bolado 500 Gr', price: 29000, image: Bolado, category: 'Indomina',
      description: 'Olahan ikan berbalut kulit tahu dengan isian telur puyuh utuh. Teksturnya lembut di dalam dan renyah saat digoreng, cocok sebagai lauk maupun camilan spesial.'
     },
    { id: 13, name: 'Chikuwa 500 Gr', price: 28000, image: Chikuwa, category: 'Indomina',
      description: 'Chikuwa dengan sentuhan sambal khas yang menghadirkan rasa gurih dan pedas. Cocok dijadikan pelengkap berbagai menu atau camilan praktis.'
     },
    { id: 14, name: 'Olahan Ikan Ekor Udang 500 Gr', price: 28000, image: EkorUdang, category: 'Indomina',
      description: 'Surimi ikan berbentuk ekor udang dengan tampilan menarik, tekstur kenyal, dan rasa gurih. Cocok untuk aneka masakan maupun hidangan pelengkap.'
     },
    { id: 15, name: 'Cumi Flower 500 Gr', price: 30000, image: CumiFlower, category: 'Indomina',
      description: 'Olahan ikan berbentuk bunga cumi yang akan mekar saat dimasak. Memberikan tampilan unik sekaligus rasa gurih yang lezat untuk berbagai sajian.'
     },
    { id: 16, name: 'Siomay Ikan Rasa Udang 500 Gr', price: 24000, image: SiomayUdang, category: 'Indomina',
      description: 'Siomay ikan dengan cita rasa udang yang dibungkus kulit tipis. Nikmat dikukus atau digoreng sebagai camilan maupun lauk.'
     },
    { id: 17, name: 'Olahan Ikan Kaki Naga 500 Gr', price: 24000, image: KakiNaga, category: 'Indomina',
      description: 'Olahan surimi berbentuk kaki naga dengan balutan tepung roti. Menghasilkan tekstur renyah di luar dan lembut di dalam setelah digoreng.'
     },
    { id: 18, name: 'Bakso Ikan ( Oriental Mix ) 500 Gr', price: 22000, image: BaksoMix, category: 'Indomina',
      description: 'Bakso ikan dengan berbagai bentuk menarik yang membuat hidangan lebih unik. Memiliki tekstur lembut dan rasa gurih, cocok untuk sup maupun gorengan.'
     },
    { id: 19, name: 'Fish Ball Caracter 500 Gr', price: 22000, image: FBCartoon, category: 'Indomina',
      description: 'Bakso ikan berbentuk karakter lucu dengan tekstur kenyal dan rasa gurih. Praktis diolah menjadi sup, gorengan, atau menu favorit anak dan keluarga.'
     },
    { id: 20, name: 'Sosis Ayam Hemato 1 Kg (30)', price: 35000, image: Sosis30, category: 'Hemato',
      description: 'Sosis ayam dengan tekstur lembut dan cita rasa gurih yang disukai semua kalangan. Praktis diolah dengan cara digoreng, direbus, atau dipanggang sebagai lauk maupun camilan.'
     },
    { id: 21, name: 'Sosis Ayam Hemato 1 Kg (40)', price: 35000, image: Sosis40, category: 'Hemato',
      description: 'Sosis ayam dengan tekstur lembut dan cita rasa gurih yang disukai semua kalangan. Praktis diolah dengan cara digoreng, direbus, atau dipanggang sebagai lauk maupun camilan.'
     },
    { id: 22, name: 'Sosis Ayam Hemato 500 Gr', price: 18000, image: Sosis500, category: 'Hemato',
      description: 'Sosis ayam dengan tekstur lembut dan cita rasa gurih yang disukai semua kalangan. Praktis diolah dengan cara digoreng, direbus, atau dipanggang sebagai lauk maupun camilan.'
     },
    { id: 23, name: 'Nugget Hemato 250 Gr', price: 11500, image: Nugget250, category: 'Hemato',
      description: 'Nugget ayam berkualitas dengan lapisan tepung renyah dan daging yang lembut. Cocok dijadikan lauk praktis atau camilan favorit keluarga.'
     },
    { id: 24, name: 'Nugget Hemato 500 Gr', price: 18000, image: Nugget500, category: 'Hemato',
      description: 'Nugget ayam berkualitas dengan lapisan tepung renyah dan daging yang lembut. Cocok dijadikan lauk praktis atau camilan favorit keluarga.'
     },
    { id: 25, name: 'Kanzler Nugget 450 Gr', price: 42500, image: Kanzler, category: 'Lainnya',
      description: 'Nugget premium berbahan daging ayam pilihan dengan tekstur padat dan rasa gurih. Nikmat digoreng hingga keemasan untuk menemani berbagai hidangan.'
     },
    { id: 26, name: 'Kornet Ayam Ngetop', price: 19500, image: Kornet, category: 'Lainnya',
      description: 'Kornet ayam bercita rasa gurih yang praktis digunakan sebagai pelengkap nasi, roti, mie, maupun berbagai kreasi masakan.'
     },
    { id: 27, name: 'Naget Ayam 450 Gr', price: 19500, image: Richeese, category: 'Lainnya',
      description: 'Nugget ayam dengan perpaduan rasa gurih dan keju yang lezat. Memiliki tekstur renyah di luar dan lembut di dalam, cocok sebagai camilan atau lauk.'
     },
    { id: 28, name: 'Kentaki', price: 8000, image: Kentaki, category: 'Lainnya',
      description: 'Olahan ayam berbumbu khas dengan balutan tepung yang renyah setelah digoreng. Praktis disajikan sebagai lauk maupun camilan keluarga.'
     },
    { id: 29, name: 'Mini Pao Rasa Cokelat', price: 15000, image: Bakpao, category: 'Lainnya',
      description: 'Roti kukus mini dengan isian cokelat yang lembut dan manis. Cocok dinikmati sebagai camilan atau teman minum teh dan kopi.'
     },
    { id: 30, name: 'Kentang Goreng', price: 30000, image: Kentang, category: 'Lainnya',
      description: 'Kentang potong beku berkualitas dengan tekstur renyah di luar dan lembut di dalam setelah digoreng. Cocok sebagai camilan maupun pelengkap berbagai menu.'
     },
    { id: 31, name: 'Mie Sosis', price: 8000, image: MS, category: 'Lainnya',
      description: 'Olahan sosis berbentuk mie yang unik dengan tekstur kenyal dan rasa gurih. Praktis diolah menjadi camilan atau pelengkap hidangan favorit.'
     },
    { id: 32, name: 'Origin Beef Slice', price: 55000, image: Beef, category: 'Lainnya',
      description: 'Irisan daging sapi berkualitas dengan tekstur lembut dan cita rasa gurih. Cocok untuk shabu-shabu, yakiniku, suki, grill, maupun berbagai masakan lainnya.'
     },
    { id: 33, name: 'Singkong Keju', price: 15500, image: Singkong, category: 'Lainnya',
      description: 'Singkong pilihan dengan tekstur empuk dan cita rasa gurih khas keju. Nikmat digoreng hingga keemasan sebagai camilan keluarga.'
     },
    { id: 34, name: 'Cireng Beku', price: 9000, image: Cireng, category: 'Lainnya',
      description: 'Cireng beku berbahan tepung tapioka dengan tekstur kenyal di dalam dan renyah di luar setelah digoreng. Cocok disajikan dengan saus atau bumbu favorit sebagai camilan praktis.'
     },
  ];
  return initialProducts.map(p => ({
      ...p,
      description: p.description || "Produk pilihan dari Oemah Frozen. Dijamin berkualitas dan segar."
    }));
  });

  useEffect(() => {
    localStorage.setItem("myProducts", JSON.stringify(products));
  }, [products]);
  useEffect(() => {
    localStorage.setItem("myOrders", JSON.stringify(orders));
  }, [orders]);

  const processOrder = (orderData) => {
    // 1. Cek duplikasi ID
    const isDuplicate = orders.some(o => o.id === orderData.id);
    if (isDuplicate) {
        console.log("Pesanan dengan ID ini sudah ada, dibatalkan.");
        return;
    }

    // 2. Siapkan data baru
    const newOrder = {
        ...orderData,
        status: 'Diproses',
        date: new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })
    };

    // 3. Update state hanya SEKALI
    setOrders(prevOrders => {
        const updated = [newOrder, ...prevOrders];
        // 4. Simpan ke LocalStorage langsung setelah state terupdate
        localStorage.setItem("myOrders", JSON.stringify(updated));
        return updated;
    });

    console.log("Pesanan berhasil ditambahkan:", newOrder);
};
  
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route path="login" element={<Login />} />
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="profile" element={<Profile />} />
            <Route path="products" element={<ProductList products={products} />} />
            <Route path="about" element={<About />} />
            <Route path="checkout" element={<Checkout processOrder={processOrder} />} />
          </Route>
          <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<AdminDashboard orders={orders} setOrders={setOrders} products={products} setProducts={setProducts} />} />
            <Route path="add" element={<AddEditProduct setProducts={setProducts} products={products} />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;