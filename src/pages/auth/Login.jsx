import { useState } from 'react'; // 1. Import useState
import { Link, useNavigate } from 'react-router-dom'; // 2. Import useNavigate
import { motion } from 'framer-motion';
import { FaEnvelope, FaLock } from 'react-icons/fa';

export default function Login() {
  const [email, setEmail] = useState(''); // State untuk email
  const [password, setPassword] = useState(''); // State untuk password
  const navigate = useNavigate(); // Hook untuk pindah halaman

  const handleLogin = (e) => {
    e.preventDefault();
    // Simulasi pengecekan login (sesuaikan dengan email/pass admin Anda)
    if (email === "admin@frozen.com" && password === "admin123") {
      alert("Login Berhasil!");
      navigate('/admin/dashboard'); // Arahkan ke dashboard admin
    } else {
      alert("Email atau Password salah!");
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white p-8 md:p-10 rounded-[2rem] shadow-2xl border border-slate-100 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-400/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-600/20 rounded-full blur-3xl"></div>

        <div className="relative z-10">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-extrabold text-blue-950 mb-2">Selamat Datang! 👋</h1>
            <p className="text-slate-500 font-medium">Masuk untuk melanjutkan belanja stok frozen food keluarga Anda.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6"> {/* 3. Tambahkan onSubmit */}
            <div>
              <label className="block text-sm font-bold text-blue-950 mb-2">Email</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                  <FaEnvelope />
                </div>
                <input 
                  type="email" 
                  value={email} // Hubungkan ke state
                  onChange={(e) => setEmail(e.target.value)} // Update state
                  className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-amber-400/20 focus:border-amber-400 focus:bg-white outline-none transition-all font-medium text-slate-700" 
                  placeholder="contoh@email.com" 
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-blue-950 mb-2">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                  <FaLock />
                </div>
                <input 
                  type="password" 
                  value={password} // Hubungkan ke state
                  onChange={(e) => setPassword(e.target.value)} // Update state
                  className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-amber-400/20 focus:border-amber-400 focus:bg-white outline-none transition-all font-medium text-slate-700" 
                  placeholder="••••••••" 
                  required
                />
              </div>
              <div className="flex justify-end mt-2">
                <a href="#" className="text-sm font-bold text-blue-600 hover:text-amber-500 transition-colors">Lupa Password?</a>
              </div>
            </div>

            <button type="submit" className="w-full bg-blue-600 text-white font-extrabold py-4 rounded-2xl hover:bg-blue-700 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              MASUK
            </button>
          </form>

          <p className="text-center mt-8 text-slate-500 font-medium">
            Belum punya akun?{' '}
            <Link to="/register" className="text-amber-500 font-bold hover:underline">
              Daftar Sekarang
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}