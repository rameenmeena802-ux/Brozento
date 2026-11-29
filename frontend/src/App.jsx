import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import CategoryCircles from './components/CategoryCircles';
import ProductCard from './components/ProductCard';
import { MessageCircle } from 'lucide-react';
import { getProducts, getSettings } from './services/api';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import Cart from './pages/Cart';
import Shop from './pages/Shop';
import Checkout from './pages/Checkout';
import { CartProvider } from './context/CartContext';
import ProductDetail from './pages/ProductDetail';
import OrderSuccess from './pages/OrderSuccess';
import Login from './pages/Login';
import Register from './pages/Register';
import MyOrders from './pages/MyOrders';
import DynamicPage from './pages/DynamicPage';
import ContactUs from './pages/ContactUs';
import { HelmetProvider } from 'react-helmet-async';

// ===== SHOPIFY STYLE FOOTER - HAR PAGE PE AAYEGA =====
const Footer = ({ settings, pages }) => {
  return (
    <footer className="bg-[#1a1a1a] text-white pt-14 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10 text-left">
          {/* 1. Logo + About */}
          <div>
            <h2 className="text-3xl font-extrabold mb-3">{settings.siteName || "BROZENTO"}</h2>
            <p className="text-gray-400 text-sm leading-relaxed">
              Delivering premium restaurant masalas across Pakistan. Restaurant taste ab aapke ghar pe.
            </p>
            <p className="text-gray-400 text-sm mt-4">📞 {settings.phoneNumber || settings.whatsappNumber || ''}</p>
            <p className="text-gray-400 text-sm">✉️ {settings.email || ''}</p>
          </div>

          {/* 2. Quick Links */}
          <div>
            <h3 className="font-bold mb-4 uppercase text-sm tracking-wider">Quick Links</h3>
            <div className="flex flex-col gap-2.5 text-sm text-gray-400">
              <Link to="/" className="hover:text-white">Home</Link>
              <Link to="/shop" className="hover:text-white">Shop All</Link>
              <Link to="/cart" className="hover:text-white">Cart</Link>
              <Link to="/my-orders" className="hover:text-white">My Orders</Link>
              <Link to="/contact" className="hover:text-white">Contact Us</Link>
            </div>
          </div>

          {/* 3. Information Pages - ADMIN SE BANE HUE PAGES */}
          <div>
            <h3 className="font-bold mb-4 uppercase text-sm tracking-wider">Information</h3>
            <div className="flex flex-col gap-2.5 text-sm text-gray-400">
              {pages.length > 0 ? pages.map((page) => (
                <Link key={page._id} to={`/page/${page.slug}`} className="hover:text-white">
                  {page.title}
                </Link>
              )) : (
                <>
                  <Link to="/contact" className="hover:text-white">About Us</Link>
                  <Link to="/contact" className="hover:text-white">Privacy Policy</Link>
                  <Link to="/contact" className="hover:text-white">Shipping Policy</Link>
                </>
              )}
            </div>
          </div>

          {/* 4. Newsletter */}
          <div>
            <h3 className="font-bold mb-4 uppercase text-sm tracking-wider">Stay Updated</h3>
            <p className="text-gray-400 text-sm mb-3">Naye masalay aur offers ke liye follow karein.</p>
            <a href={`https://wa.me/${settings.whatsappNumber || '923001234567'}`} target="_blank" rel="noreferrer" className="bg-[#25D366] text-white px-5 py-2.5 rounded-full font-bold text-sm inline-block">
              Order on WhatsApp
            </a>
          </div>
        </div>

        <p className="text-sm text-gray-500 border-t border-gray-800 pt-6 text-center">
          © 2026 Brozento Pakistan. All Rights Reserved. 100% Advance Payment Policy.
        </p>
      </div>
    </footer>
  );
};

function App() {
  const [products, setProducts] = useState([]);
  const [settings, setSettings] = useState({});
  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const prodData = await getProducts();
      const setData = await getSettings();
      setProducts(prodData);
      setSettings(setData);
      setLoading(false);
    };
    const fetchPages = async () => {
      try {
        const res = await fetch('https://brozento-backend.vercel.app/api/pages');
        const data = await res.json();
        setPages(data);
      } catch (e) { console.error(e); }
    };
    fetchData();
    fetchPages();
  }, []);

  return (
    <HelmetProvider>
      <CartProvider>
        <Router>
          <div className="min-h-screen bg-white font-sans flex flex-col">
            <Navbar />
            <div className="flex-1">
              <Routes>
                <Route path="/" element={
                  <>
                    <HeroSection />
                    <CategoryCircles />
                    <div className="container mx-auto px-4 py-12 mb-10">
                      <div className="flex justify-between items-end mb-8 border-b pb-4">
                        <div>
                          <h2 className="text-3xl font-extrabold text-brozentoDark">Trending Products</h2>
                          <p className="text-gray-500 mt-1">Our most loved restaurant-grade masalas</p>
                        </div>
                        <Link to="/shop" className="border-2 border-brozentoDark text-brozentoDark px-5 py-2 rounded-lg font-bold hover:bg-brozentoDark hover:text-white transition text-sm hidden sm:block">View All</Link>
                      </div>
                      {loading ? <p className="text-center text-gray-500 py-10">Loading products...</p> : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                          {products.map((prod) => (
                            <ProductCard key={prod._id} id={prod._id} title={prod.title} price={`Rs ${prod.price}`} oldPrice={`Rs ${prod.oldPrice}`} discount={prod.discount} image={prod.image} />
                          ))}
                        </div>
                      )}
                    </div>
                  </>
                } />
                <Route path="/shop" element={<Shop />} />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/order-success" element={<OrderSuccess />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/my-orders" element={<MyOrders />} />
                <Route path="/page/:slug" element={<DynamicPage />} />
                <Route path="/contact" element={<ContactUs />} />
                <Route path="/admin" element={<AdminLogin />} />
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
              </Routes>
            </div>
            <Footer settings={settings} pages={pages} />
            <a href={`https://wa.me/${settings.whatsappNumber || '923001234567'}`} target="_blank" rel="noopener noreferrer" className="fixed bottom-6 left-6 bg-[#25D366] text-white px-5 py-3 rounded-full shadow-2xl flex items-center gap-2 font-bold hover:bg-[#128C7E] transition z-50">
              <MessageCircle size={24} /> Order on WhatsApp
            </a>
          </div>
        </Router>
      </CartProvider>
    </HelmetProvider>
  );
}

export default App;