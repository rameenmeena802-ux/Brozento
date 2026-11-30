import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import CategoryCircles from './components/CategoryCircles';
import ProductCard from './components/ProductCard';
import { MessageCircle, Instagram } from 'lucide-react';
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
import BlogList from './pages/BlogList'; // YEH NAYA
import BlogDetail from './pages/BlogDetail'; // YEH NAYA
import { HelmetProvider } from 'react-helmet-async';

// ===== SHOPIFY STYLE FOOTER - THEME EDITOR SE CONTROL HOGA =====
const Footer = ({ settings, pages }) => {
  const footerPages = settings.footerMenuIds && settings.footerMenuIds.length > 0
    ? pages.filter(p => settings.footerMenuIds.includes(p._id))
    : pages;

  return (
    <footer style={{ backgroundColor: settings.footerBgColor || '#1a1a1a' }} className="text-white pt-14 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10 text-left">
          {/* 1. Logo + About + Contact */}
          <div>
            <h2 className="text-3xl font-extrabold mb-3">{settings.siteName || "BROZENTO"}</h2>
            <p className="text-gray-400 text-sm leading-relaxed">
              {settings.footerAbout || 'Delivering premium restaurant masalas across Pakistan. Restaurant taste ab aapke ghar pe.'}
            </p>
            {(settings.footerShowContact ?? true) && (
              <>
                <p className="text-gray-400 text-sm mt-4">📞 {settings.footerPhone || settings.whatsappNumber || '0334 8248381'}</p>
                <p className="text-gray-400 text-sm">✉️ {settings.footerEmail || 'support@brozento.com'}</p>
              </>
            )}
          </div>

          {/* 2. Quick Links */}
          {(settings.footerShowQuickLinks ?? true) && (
            <div>
              <h3 className="font-bold mb-4 uppercase text-sm tracking-wider">Quick Links</h3>
              <div className="flex flex-col gap-2.5 text-sm text-gray-400">
                <Link to="/" className="hover:text-white">Home</Link>
                <Link to="/shop" className="hover:text-white">Shop All</Link>
                <Link to="/blog" className="hover:text-white">Blog</Link> {/* YEH NAYA */}
                <Link to="/cart" className="hover:text-white">Cart</Link>
                <Link to="/my-orders" className="hover:text-white">My Orders</Link>
                <Link to="/contact" className="hover:text-white">Contact Us</Link>
              </div>
            </div>
          )}

          {/* 3. Information Pages */}
          <div>
            <h3 className="font-bold mb-4 uppercase text-sm tracking-wider">Information</h3>
            <div className="flex flex-col gap-2.5 text-sm text-gray-400">
              {footerPages.length > 0 ? footerPages.map((page) => (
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
          {(settings.footerShowNewsletter ?? true) && (
            <div>
              <h3 className="font-bold mb-4 uppercase text-sm tracking-wider">Stay Updated</h3>
              <p className="text-gray-400 text-sm mb-3">Naye masalay aur offers ke liye follow karein.</p>
              <a href={`https://wa.me/${settings.whatsappNumber || '923348248381'}`} target="_blank" rel="noreferrer" className="bg-[#25D366] text-white px-5 py-2.5 rounded-full font-bold text-sm inline-block">
                Order on WhatsApp
              </a>
            </div>
          )}
        </div>

        <p className="text-sm text-gray-500 border-t border-gray-800 pt-6 text-center">
          {settings.footerCopyright || '© 2026 Brozento Pakistan. All Rights Reserved. 100% Advance Payment Policy.'}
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

  const trendingCount = settings.homeTrendingCount || 8;
  const trendingProducts = products.slice(0, trendingCount);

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
                    {(settings.homeShowHero ?? true) && <HeroSection />}
                    {(settings.homeShowCategories ?? true) && <CategoryCircles />}
                    {(settings.homeShowTrending ?? true) && (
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
                            {trendingProducts.map((prod) => (
                              <ProductCard key={prod._id} id={prod._id} title={prod.title} price={`Rs ${prod.price}`} oldPrice={`Rs ${prod.oldPrice}`} discount={prod.discount} image={prod.image} />
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {(settings.homeShowInstagram ?? true) && (
                      <div className="bg-gray-50 py-16">
                        <div className="container mx-auto px-4 text-center">
                          <h2 className="text-3xl font-extrabold text-brozentoDark mb-2">Follow Us on Instagram</h2>
                          <p className="text-gray-500 mb-8">Tag @brozento to get featured on our page</p>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {[1, 2, 3, 4].map((i) => (
                              <a key={i} href={settings.instagramUrl || "https://instagram.com"} target="_blank" rel="noreferrer" className="aspect-square bg-gray-200 rounded-xl overflow-hidden relative group cursor-pointer">
                                  <img src={`https://source.unsplash.com/random/400x400?food,spices&${i}`} alt="Instagram" className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                                    <Instagram className="text-white" size={32} />
                                  </div>
                              </a>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {(settings.homeShowWhyUs ?? true) && (
                      <div className="container mx-auto px-4 pb-14">
                        <div className="bg-gray-50 rounded-2xl p-8 md:p-10 border">
                          <h2 className="text-2xl md:text-3xl font-extrabold text-center mb-2">{settings.homeWhyUsTitle || 'Why Brozento?'}</h2>
                          <p className="text-gray-500 text-center mb-8 text-sm md:text-base">Restaurant taste, premium quality, aur all Pakistan delivery.</p>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                            <div className="bg-white p-5 rounded-xl border"><div className="text-2xl mb-2">🚚</div><h3 className="font-bold text-sm">Free Delivery</h3><p className="text-xs text-gray-500 mt-1">All Over Pakistan</p></div>
                            <div className="bg-white p-5 rounded-xl border"><div className="text-2xl mb-2">⭐</div><h3 className="font-bold text-sm">Premium Quality</h3><p className="text-xs text-gray-500 mt-1">Restaurant Grade Masalas</p></div>
                            <div className="bg-white p-5 rounded-xl border"><div className="text-2xl mb-2">✅</div><h3 className="font-bold text-sm">100% Advance Payment</h3><p className="text-xs text-gray-500 mt-1">Safe & Secure</p></div>
                            <div className="bg-white p-5 rounded-xl border"><div className="text-2xl mb-2">💬</div><h3 className="font-bold text-sm">WhatsApp Order</h3><p className="text-xs text-gray-500 mt-1">Easy Ordering</p></div>
                          </div>
                        </div>
                      </div>
                    )}
                  </>
                } />
                
                {/* OTHER ROUTES */}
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
                
                {/* BLOG ROUTES */}
                <Route path="/blog" element={<BlogList />} /> {/* YEH NAYA */}
                <Route path="/blog/:slug" element={<BlogDetail />} /> {/* YEH NAYA */}
                
                <Route path="/admin" element={<AdminLogin />} />
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
              </Routes>
            </div>
            <Footer settings={settings} pages={pages} />
            <a href={`https://wa.me/${settings.whatsappNumber || '923348248381'}`} target="_blank" rel="noopener noreferrer" className="fixed bottom-6 left-6 bg-[#25D366] text-white px-5 py-3 rounded-full shadow-2xl flex items-center gap-2 font-bold hover:bg-[#128C7E] transition z-50">
              <MessageCircle size={24} /> Order on WhatsApp
            </a>
          </div>
        </Router>
      </CartProvider>
    </HelmetProvider>
  );
}

export default App;