import { Link, Outlet } from 'react-router-dom';

export default function AdminLayout() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-blue-950 text-white p-6">
        <h2 className="text-xl font-bold mb-10">Admin Panel</h2>
        <nav className="space-y-4">
          <Link to="/admin/dashboard" className="block hover:text-blue-400">Dashboard Produk</Link>
          <Link to="/" className="block hover:text-blue-400 text-red-400">Keluar ke Toko</Link>
        </nav>
      </div>
      {/* Konten */}
      <div className="flex-1 p-8">
        <Outlet />
      </div>
    </div>
  );
}