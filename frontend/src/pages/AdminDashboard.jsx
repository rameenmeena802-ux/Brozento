import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, PlusCircle, Edit, Trash2, X, ShoppingBag, Package, Truck, Settings as SettingsIcon, Layers, Upload, FileText, Mail, Star, BarChart3, Palette, Eye } from 'lucide-react';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const [stats, setStats] = useState({ totalSales: 0, totalOrders: 0, pendingOrders: 0, totalProducts: 0, totalCustomers: 0 });

  // Product States
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [metaDescription, setMetaDescription] = useState('');
  const [tags, setTags] = useState('');
  const [price, setPrice] = useState('');
  const [oldPrice, setOldPrice] = useState('');
  const [image, setImage] = useState(null);
  const [imageUrl, setImageUrl] = useState('');
  const [video, setVideo] = useState(null);
  const [videoUrl, setVideoUrl] = useState('');
  const [category, setCategory] = useState('Special');
  const [uploading, setUploading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);
  const [minQty, setMinQty] = useState(1);
  const [maxQty, setMaxQty] = useState(10);

  // Variants
  const [variants, setVariants] = useState([]);
  const [newVariantName, setNewVariantName] = useState('');
  const [newVariantPrice, setNewVariantPrice] = useState('');
  const [newVariantOldPrice, setNewVariantOldPrice] = useState('');
  const [newVariantStock, setNewVariantStock] = useState(100);

  // Orders
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(true);

  // Cities
  const [cities, setCities] = useState([]);
  const [cityName, setCityName] = useState('');
  const [deliveryCharge, setDeliveryCharge] = useState('');

  // Categories
  const [categories, setCategories] = useState([]);
  const [catName, setCatName] = useState('');
  const [catImage, setCatImage] = useState('');

  // Pages
  const [pages, setPages] = useState([]);
  const [pageTitle, setPageTitle] = useState('');
  const [pageContent, setPageContent] = useState('');
  const [pageMetaDescription, setPageMetaDescription] = useState('');
  const [pageTags, setPageTags] = useState('');
  const [editPageId, setEditPageId] = useState(null);

  // Messages
  const [messages, setMessages] = useState([]);
  const [messagesLoading, setMessagesLoading] = useState(true);

  // Reviews
  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(true);

  // ===== SETTINGS + THEME EDITOR - SHOPIFY STYLE =====
  const defaultSettings = {
    siteName: '',
    logoUrl: '',
    topBarText: '',
    topBarBgColor: '#1a1a1a',
    topBarTextColor: '#ffffff',
    heroTitle: '',
    heroSubtitle: '',
    heroTitleColor: '#ffffff',
    heroBgColor: '#c40000',
    heroImages: [],
    heroVideoUrl: '',
    whatsappNumber: '',
    instagramUrl: 'https://instagram.com', // NAYA
    // Hero Controls
    heroShowTitle: true,
    heroShowSubtitle: true,
    heroShowButton: true,
    heroButtonText: 'Shop Masalas',
    heroButtonLink: '/shop',
    heroBadgeText: 'BROZENTO PREMIUM',
    heroTextAlign: 'left',
    heroOverlayOpacity: 0.45,
    // Header Menu
    headerShowPages: true,
    headerMenuIds: [],
    // Footer Full
    footerAbout: 'Delivering premium restaurant masalas across Pakistan. Restaurant taste ab aapke ghar pe.',
    footerEmail: '',
    footerPhone: '',
    footerBgColor: '#1a1a1a',
    footerCopyright: '© 2026 Brozento Pakistan. All Rights Reserved. 100% Advance Payment Policy.',
    footerShowNewsletter: true,
    footerShowContact: true,
    footerShowQuickLinks: true,
    footerMenuIds: [],
    // Home Page Sections
    homeShowHero: true,
    homeShowCategories: true,
    homeShowTrending: true,
    homeTrendingCount: 8,
    homeShowWhyUs: true,
    homeShowReviews: true,
    homeShowInstagram: true, // NAYA
    homeWhyUsTitle: 'Why Brozento?',
    homeReviewsTitle: 'What Our Customers Say',
  };
  const [siteSettings, setSiteSettings] = useState(defaultSettings);

  const navigate = useNavigate();
  const token = localStorage.getItem('adminToken');
  const API_BASE = 'https://brozento-backend.vercel.app/api';

  useEffect(() => {
    if (!token) {
      navigate('/admin');
    } else {
      fetchStats(); fetchProducts(); fetchOrders(); fetchCities(); fetchCategories(); fetchPages(); fetchMessages(); fetchReviews(); fetchSettings();
    }
  }, [token, navigate]);

  const fetchStats = async () => { try { const res = await fetch(`${API_BASE}/analytics`); const data = await res.json(); setStats(data); } catch (e) { console.error(e); } };
  const fetchProducts = async () => { try { const res = await fetch(`${API_BASE}/products`); const data = await res.json(); setProducts(data); setLoading(false); } catch (e) { console.error(e); } };
  const fetchOrders = async () => { try { const res = await fetch(`${API_BASE}/orders`); const data = await res.json(); setOrders(data); setOrdersLoading(false); } catch (e) { console.error(e); } };
  const fetchCities = async () => { try { const res = await fetch(`${API_BASE}/cities`); const data = await res.json(); setCities(data); } catch (e) { console.error(e); } };
  const fetchCategories = async () => { try { const res = await fetch(`${API_BASE}/categories`); const data = await res.json(); setCategories(data); } catch (e) { console.error(e); } };
  const fetchPages = async () => { try { const res = await fetch(`${API_BASE}/pages`); const data = await res.json(); setPages(data); } catch (e) { console.error(e); } };
  const fetchMessages = async () => { try { const res = await fetch(`${API_BASE}/contact`); const data = await res.json(); setMessages(data); setMessagesLoading(false); } catch (e) { console.error(e); } };
  const fetchReviews = async () => { try { const res = await fetch(`${API_BASE}/reviews`); const data = await res.json(); setReviews(data); setReviewsLoading(false); } catch (e) { console.error(e); } };
  const fetchSettings = async () => { try { const res = await fetch(`${API_BASE}/settings`); const data = await res.json(); setSiteSettings({ ...defaultSettings, ...data, heroImages: data.heroImages || [] }); } catch (e) { console.error(e); } };

  // Menu toggle helper - Header / Footer me kon sa page aaye
  const toggleMenuId = (field, id) => {
    const arr = siteSettings[field] || [];
    const next = arr.includes(id) ? arr.filter(x => x !== id) : [...arr, id];
    setSiteSettings({ ...siteSettings, [field]: next });
  };

  const handleLogout = () => { localStorage.removeItem('adminToken'); localStorage.removeItem('adminUser'); navigate('/admin'); };

  const uploadImageToCloudinary = async (file) => {
    const formData = new FormData();
    formData.append('image', file);
    setUploading(true);
    try {
      const res = await fetch(`${API_BASE}/upload`, { method: 'POST', body: formData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Upload failed');
      setUploading(false);
      return data.imageUrl;
    } catch (error) { alert(`Upload Error: ${error.message}`); setUploading(false); return null; }
  };

  const resetForm = () => {
    setTitle(''); setDescription(''); setMetaDescription(''); setTags(''); setPrice(''); setOldPrice('');
    setImage(null); setImageUrl(''); setVideo(null); setVideoUrl(''); setCategory('Special'); setMinQty(1); setMaxQty(10); setVariants([]);
    setIsEditing(false); setEditId(null);
  };

  const addVariant = () => {
    if (!newVariantName || !newVariantPrice) return alert('Variant name and price required');
    setVariants([...variants, { name: newVariantName, price: Number(newVariantPrice), oldPrice: Number(newVariantOldPrice) || 0, stock: Number(newVariantStock) }]);
    setNewVariantName(''); setNewVariantPrice(''); setNewVariantOldPrice(''); setNewVariantStock(100);
  };
  const removeVariant = (index) => { setVariants(variants.filter((_, i) => i !== index)); };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    if (!image && !imageUrl && !video && !videoUrl && !isEditing) { alert('Please select an image or video'); return; }
    let finalImageUrl = imageUrl; let finalVideoUrl = videoUrl;
    if (image) { finalImageUrl = await uploadImageToCloudinary(image); if (!finalImageUrl) return; }
    if (video) { finalVideoUrl = await uploadImageToCloudinary(video); if (!finalVideoUrl) return; }
    let discountStr = "";
    if (oldPrice && price && oldPrice > price) { discountStr = `-${Math.round(((oldPrice - price) / oldPrice) * 100)}%`; }
    const productData = { title, description, metaDescription, tags: tags.split(',').map(t => t.trim()).filter(t => t !== ''), price: Number(price), oldPrice: Number(oldPrice) || 0, discount: discountStr, image: finalImageUrl, video: finalVideoUrl, category, variants, minOrderQuantity: Number(minQty), maxOrderQuantity: Number(maxQty) };
    try {
      const url = isEditing ? `${API_BASE}/products/${editId}` : `${API_BASE}/products`;
      const method = isEditing ? 'PUT' : 'POST';
      const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(productData) });
      if (res.ok) { alert(isEditing ? 'Product Updated Successfully!' : 'Product Added Successfully!'); resetForm(); fetchProducts(); }
    } catch (error) { console.error(error); }
  };

  const handleDelete = async (id) => { if (window.confirm("Are you sure you want to delete this product?")) { try { await fetch(`${API_BASE}/products/${id}`, { method: 'DELETE' }); fetchProducts(); } catch (e) { console.error(e); } } };

  const handleEdit = (product) => {
    setIsEditing(true); setEditId(product._id); setTitle(product.title); setDescription(product.description || ''); setMetaDescription(product.metaDescription || ''); setTags(product.tags?.join(', ') || ''); setPrice(product.price); setOldPrice(product.oldPrice); setImageUrl(product.image); setVideoUrl(product.video); setCategory(product.category); setMinQty(product.minOrderQuantity || 1); setMaxQty(product.maxOrderQuantity || 10); setVariants(product.variants || []); window.scrollTo(0, 0);
  };

  const updateOrderStatus = async (orderId, newStatus) => { try { await fetch(`${API_BASE}/orders/${orderId}/status`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status: newStatus }) }); fetchOrders(); } catch (e) { console.error(e); } };

  const handleAddCity = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_BASE}/cities`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ cityName, deliveryCharge: Number(deliveryCharge) }) });
      if (res.ok) { alert('City Added!'); setCityName(''); setDeliveryCharge(''); fetchCities(); } else { const data = await res.json(); alert(data.message); }
    } catch (e) { console.error(e); }
  };
  const handleDeleteCity = async (id) => { if (window.confirm("Delete this city?")) { await fetch(`${API_BASE}/cities/${id}`, { method: 'DELETE' }); fetchCities(); } };

  const handleAddCategory = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_BASE}/categories`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: catName, image: catImage }) });
      if (res.ok) { alert('Category Added!'); setCatName(''); setCatImage(''); fetchCategories(); } else { const data = await res.json(); alert(data.message); }
    } catch (e) { console.error(e); }
  };
  const handleDeleteCategory = async (id) => { if (window.confirm("Delete this category?")) { await fetch(`${API_BASE}/categories/${id}`, { method: 'DELETE' }); fetchCategories(); } };

  const handleAddPage = async (e) => {
    e.preventDefault();
    try {
      const generatedSlug = pageTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
      const method = editPageId ? 'PUT' : 'POST';
      const url = editPageId ? `${API_BASE}/pages/${editPageId}` : `${API_BASE}/pages`;
      const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title: pageTitle, slug: generatedSlug, content: pageContent, metaDescription: pageMetaDescription, tags: pageTags.split(',').map(t => t.trim()).filter(t => t !== '') }) });
      if (res.ok) { alert(editPageId ? 'Page Updated!' : 'Page Added!'); setPageTitle(''); setPageContent(''); setPageMetaDescription(''); setPageTags(''); setEditPageId(null); fetchPages(); } else { const data = await res.json(); alert(data.message); }
    } catch (e) { console.error(e); }
  };
  const handleDeletePage = async (id) => { if (window.confirm("Delete this page?")) { await fetch(`${API_BASE}/pages/${id}`, { method: 'DELETE' }); fetchPages(); } };
  const handleEditPage = (page) => { setEditPageId(page._id); setPageTitle(page.title); setPageContent(page.content); setPageMetaDescription(page.metaDescription || ''); setPageTags(page.tags?.join(', ') || ''); window.scrollTo(0, 0); };

  const handleDeleteMessage = async (id) => { if (window.confirm("Delete this message?")) { await fetch(`${API_BASE}/contact/${id}`, { method: 'DELETE' }); fetchMessages(); } };
  const handleDeleteReview = async (id) => { if (window.confirm("Delete this review?")) { await fetch(`${API_BASE}/reviews/${id}`, { method: 'DELETE' }); fetchReviews(); } };

  const handleUpdateSettings = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_BASE}/settings`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(siteSettings) });
      if (res.ok) { alert('Settings Updated Successfully!'); } else { alert('Save failed - Backend me settings save nahi ho raha'); }
    } catch (e) { console.error(e); }
  };

  const tabBtn = (tab, label, Icon, count) => (
    <button key={tab} onClick={() => setActiveTab(tab)} className={`pb-3 px-2 font-bold flex items-center gap-2 whitespace-nowrap ${activeTab === tab ? 'text-brozentoRed border-b-2 border-brozentoRed' : 'text-gray-500'}`}>
      <Icon size={20} /> {label} {count !== undefined ? `(${count})` : ''}
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <nav className="bg-white shadow-sm border-b px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-extrabold text-brozentoDark">Brozento Admin</h1>
        <button onClick={handleLogout} className="flex items-center gap-2 text-red-600 font-semibold hover:text-red-800"><LogOut size={18} /> Logout</button>
      </nav>

      <div className="container mx-auto px-6 pt-6 flex gap-4 border-b overflow-x-auto">
        {tabBtn('dashboard', 'Dashboard', BarChart3)}
        {tabBtn('products', 'Products', Package)}
        {tabBtn('orders', 'Orders', ShoppingBag, orders.length)}
        {tabBtn('shipping', 'Shipping', Truck)}
        {tabBtn('categories', 'Categories', Layers)}
        {tabBtn('pages', 'Pages', FileText)}
        {tabBtn('messages', 'Messages', Mail, messages.length)}
        {tabBtn('reviews', 'Reviews', Star, reviews.length)}
        {tabBtn('theme', 'Theme Editor', Palette)}
        {tabBtn('settings', 'Settings', SettingsIcon)}
      </div>

      {activeTab === 'dashboard' && (
        <div className="container mx-auto p-6">
          <h2 className="text-2xl font-bold mb-6">Dashboard Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="bg-white p-6 rounded-xl shadow-sm border"><p className="text-gray-500 text-sm font-semibold">Total Sales</p><h3 className="text-3xl font-extrabold text-brozentoRed mt-2">Rs {stats.totalSales}</h3></div>
            <div className="bg-white p-6 rounded-xl shadow-sm border"><p className="text-gray-500 text-sm font-semibold">Total Orders</p><h3 className="text-3xl font-extrabold text-blue-600 mt-2">{stats.totalOrders}</h3></div>
            <div className="bg-white p-6 rounded-xl shadow-sm border"><p className="text-gray-500 text-sm font-semibold">Pending Orders</p><h3 className="text-3xl font-extrabold text-yellow-600 mt-2">{stats.pendingOrders}</h3></div>
            <div className="bg-white p-6 rounded-xl shadow-sm border"><p className="text-gray-500 text-sm font-semibold">Total Products</p><h3 className="text-3xl font-extrabold text-green-600 mt-2">{stats.totalProducts}</h3></div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <h3 className="font-bold text-lg mb-4">Quick Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between border-b pb-2"><span className="text-gray-600">Total Customers</span><span className="font-bold">{stats.totalCustomers}</span></div>
                <div className="flex justify-between border-b pb-2"><span className="text-gray-600">Pending Orders</span><span className="font-bold text-yellow-600">{stats.pendingOrders}</span></div>
                <div className="flex justify-between border-b pb-2"><span className="text-gray-600">Delivered Orders</span><span className="font-bold text-green-600">{stats.totalOrders - stats.pendingOrders}</span></div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <h3 className="font-bold text-lg mb-4">Quick Actions</h3>
              <div className="grid grid-cols-2 gap-3">
                <button onClick={() => setActiveTab('products')} className="bg-blue-50 text-blue-700 p-4 rounded-lg font-semibold hover:bg-blue-100">Add Product</button>
                <button onClick={() => setActiveTab('orders')} className="bg-yellow-50 text-yellow-700 p-4 rounded-lg font-semibold hover:bg-yellow-100">View Orders</button>
                <button onClick={() => setActiveTab('pages')} className="bg-purple-50 text-purple-700 p-4 rounded-lg font-semibold hover:bg-purple-100">Add Page</button>
                <button onClick={() => setActiveTab('theme')} className="bg-pink-50 text-pink-700 p-4 rounded-lg font-semibold hover:bg-pink-100">Theme Editor</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'products' && (
        <div className="container mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-md h-max sticky top-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold flex items-center gap-2">{isEditing ? <Edit size={20} /> : <PlusCircle size={20} />} {isEditing ? 'Edit Product' : 'Add New Product'}</h2>
              {isEditing && (<button onClick={resetForm} className="text-gray-500 hover:text-red-500"><X size={20} /></button>)}
            </div>
            <form onSubmit={handleAddProduct} className="space-y-4">
              <input type="text" placeholder="Product Title" value={title} onChange={(e) => setTitle(e.target.value)} required className="w-full px-3 py-2 border rounded" />
              <textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} rows="2" className="w-full px-3 py-2 border rounded"></textarea>
              <textarea placeholder="Meta Description (SEO)" value={metaDescription} onChange={(e) => setMetaDescription(e.target.value)} rows="2" className="w-full px-3 py-2 border rounded"></textarea>
              <input type="text" placeholder="Tags (comma separated)" value={tags} onChange={(e) => setTags(e.target.value)} className="w-full px-3 py-2 border rounded" />
              <div className="grid grid-cols-2 gap-2">
                <input type="number" placeholder="Base Price" value={price} onChange={(e) => setPrice(e.target.value)} className="w-full px-3 py-2 border rounded" />
                <input type="number" placeholder="Old Price" value={oldPrice} onChange={(e) => setOldPrice(e.target.value)} className="w-full px-3 py-2 border rounded" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input type="number" placeholder="Min Qty" value={minQty} onChange={(e) => setMinQty(e.target.value)} className="w-full px-3 py-2 border rounded" />
                <input type="number" placeholder="Max Qty" value={maxQty} onChange={(e) => setMaxQty(e.target.value)} className="w-full px-3 py-2 border rounded" />
              </div>
              <div><label className="block text-sm font-semibold text-gray-600 mb-1">Upload Image</label><input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} className="w-full text-sm" /></div>
              <div><label className="block text-sm font-semibold text-gray-600 mb-1">Upload Video</label><input type="file" accept="video/*" onChange={(e) => setVideo(e.target.files[0])} className="w-full text-sm" /></div>
              <div className="border p-3 rounded bg-gray-50">
                <h3 className="font-bold mb-2">Variants (Sizes)</h3>
                {variants.map((v, i) => (<div key={i} className="flex justify-between items-center bg-white p-2 mb-1 rounded border"><span>{v.name} - Rs {v.price}</span><button type="button" onClick={() => removeVariant(i)} className="text-red-500"><X size={16} /></button></div>))}
                <div className="grid grid-cols-2 gap-2 mt-2">
                  <input type="text" placeholder="Name (e.g. 1kg)" value={newVariantName} onChange={(e) => setNewVariantName(e.target.value)} className="px-2 py-1 border rounded text-sm" />
                  <input type="number" placeholder="Price" value={newVariantPrice} onChange={(e) => setNewVariantPrice(e.target.value)} className="px-2 py-1 border rounded text-sm" />
                  <input type="number" placeholder="Old Price" value={newVariantOldPrice} onChange={(e) => setNewVariantOldPrice(e.target.value)} className="px-2 py-1 border rounded text-sm" />
                  <input type="number" placeholder="Stock" value={newVariantStock} onChange={(e) => setNewVariantStock(e.target.value)} className="px-2 py-1 border rounded text-sm" />
                </div>
                <button type="button" onClick={addVariant} className="w-full mt-2 bg-gray-800 text-white py-1 rounded text-sm hover:bg-black">+ Add Variant</button>
              </div>
              <button type="submit" disabled={uploading} className={`w-full text-white font-bold py-2 rounded disabled:bg-gray-400 ${isEditing ? 'bg-blue-600 hover:bg-blue-700' : 'bg-brozentoRed hover:bg-red-700'}`}>{uploading ? 'Uploading...' : isEditing ? 'Update Product' : 'Add Product'}</button>
            </form>
          </div>
          <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-xl font-bold mb-4">All Products ({products.length})</h2>
            {loading ? <p>Loading...</p> : (
              <div className="overflow-x-auto"><table className="w-full text-left"><thead><tr className="bg-gray-100 border-b"><th className="p-3 text-sm font-semibold">Media</th><th className="p-3 text-sm font-semibold">Title</th><th className="p-3 text-sm font-semibold">Price</th><th className="p-3 text-sm font-semibold">Actions</th></tr></thead>
                <tbody>{products.map((prod) => (<tr key={prod._id} className="border-b hover:bg-gray-50"><td className="p-3">{prod.image ? <img src={prod.image} alt="" className="w-12 h-12 object-cover rounded" /> : <span className="text-xs text-gray-400">No Image</span>}</td><td className="p-3 font-medium">{prod.title}</td><td className="p-3 text-brozentoRed font-bold">Rs {prod.price}</td><td className="p-3 flex gap-2"><button onClick={() => handleEdit(prod)} className="p-2 bg-blue-100 text-blue-600 rounded"><Edit size={16} /></button><button onClick={() => handleDelete(prod._id)} className="p-2 bg-red-100 text-red-600 rounded"><Trash2 size={16} /></button></td></tr>))}</tbody></table></div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'orders' && (
        <div className="container mx-auto p-6">
          <h2 className="text-2xl font-bold mb-6">Recent Orders</h2>
          {ordersLoading ? <p>Loading orders...</p> : orders.length === 0 ? <p className="text-gray-500">No orders yet.</p> : (
            <div className="grid grid-cols-1 gap-4">{orders.map((order) => (
              <div key={order._id} className="bg-white p-6 rounded-xl shadow-sm border">
                <div className="flex flex-col md:flex-row justify-between mb-4 border-b pb-4 gap-4">
                  <div><h3 className="font-bold text-lg">Order #{order._id.slice(-6).toUpperCase()}</h3><p className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleString()}</p></div>
                  <div><p className="font-semibold">{order.customerName}</p><p className="text-sm text-gray-500">{order.phone} | {order.city}</p><p className="text-sm text-gray-500">{order.address}</p></div>
                  <div><p className="font-bold text-brozentoRed text-xl">Rs {order.totalAmount}</p><p className="text-sm font-semibold text-gray-600">Payment: {order.paymentMethod}</p></div>
                  <div><select value={order.orderStatus} onChange={(e) => updateOrderStatus(order._id, e.target.value)} className="border p-2 rounded-lg bg-gray-50 font-semibold text-sm"><option value="Pending">Pending</option><option value="Processing">Processing</option><option value="Shipped">Shipped</option><option value="Delivered">Delivered</option></select></div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">{order.items.map((item, index) => (<div key={index} className="flex items-center gap-3 bg-gray-50 p-2 rounded-lg">{item.image && <img src={item.image} alt="" className="w-10 h-10 object-cover rounded" />}<div><p className="text-sm font-semibold">{item.title} {item.variantName && `(${item.variantName})`}</p><p className="text-xs text-gray-500">Qty: {item.quantity} x Rs {item.price}</p></div></div>))}</div>
                {order.paymentScreenshot && (<div className="mt-4 bg-blue-50 p-3 rounded-lg border border-blue-200"><p className="text-sm font-semibold mb-2">Payment Screenshot:</p><a href={order.paymentScreenshot} target="_blank" rel="noreferrer"><img src={order.paymentScreenshot} alt="Payment" className="w-32 h-32 object-cover rounded-lg border-2 border-blue-400" /></a></div>)}
              </div>
            ))}</div>
          )}
        </div>
      )}

      {activeTab === 'shipping' && (
        <div className="container mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-md h-max sticky top-6">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><PlusCircle size={20} /> Add New City</h2>
            <form onSubmit={handleAddCity} className="space-y-4">
              <input type="text" placeholder="City Name (e.g. Karachi)" value={cityName} onChange={(e) => setCityName(e.target.value)} required className="w-full px-3 py-2 border rounded" />
              <input type="number" placeholder="Delivery Charge (Rs)" value={deliveryCharge} onChange={(e) => setDeliveryCharge(e.target.value)} required className="w-full px-3 py-2 border rounded" />
              <button type="submit" className="w-full bg-brozentoRed text-white font-bold py-2 rounded">Add City</button>
            </form>
          </div>
          <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-xl font-bold mb-4">Delivery Charges by City ({cities.length})</h2>
            <div className="overflow-x-auto"><table className="w-full text-left"><thead><tr className="bg-gray-100 border-b"><th className="p-3 text-sm font-semibold">City</th><th className="p-3 text-sm font-semibold">Charge</th><th className="p-3 text-sm font-semibold">Actions</th></tr></thead><tbody>{cities.map((city) => (<tr key={city._id} className="border-b"><td className="p-3 font-medium">{city.cityName}</td><td className="p-3 font-bold text-brozentoRed">Rs {city.deliveryCharge}</td><td className="p-3"><button onClick={() => handleDeleteCity(city._id)} className="p-2 bg-red-100 text-red-600 rounded"><Trash2 size={16} /></button></td></tr>))}</tbody></table></div>
          </div>
        </div>
      )}

      {activeTab === 'categories' && (
        <div className="container mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-md h-max sticky top-6">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><PlusCircle size={20} /> Add New Category</h2>
            <form onSubmit={handleAddCategory} className="space-y-4">
              <input type="text" placeholder="Category Name (e.g. Broast)" value={catName} onChange={(e) => setCatName(e.target.value)} required className="w-full px-3 py-2 border rounded" />
              <div className="flex gap-2">
                <input type="text" placeholder="Category Image URL" value={catImage} onChange={(e) => setCatImage(e.target.value)} className="w-full px-3 py-2 border rounded" />
                <label className="bg-gray-200 px-3 py-2 rounded-lg cursor-pointer flex items-center"><Upload size={18} /><input type="file" className="hidden" accept="image/*" onChange={async (e) => { if (e.target.files[0]) { const url = await uploadImageToCloudinary(e.target.files[0]); if (url) setCatImage(url); } }} /></label>
              </div>
              <button type="submit" className="w-full bg-brozentoRed text-white font-bold py-2 rounded">Add Category</button>
            </form>
          </div>
          <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-xl font-bold mb-4">All Categories ({categories.length})</h2>
            <div className="overflow-x-auto"><table className="w-full text-left"><thead><tr className="bg-gray-100 border-b"><th className="p-3 text-sm font-semibold">Name</th><th className="p-3 text-sm font-semibold">Actions</th></tr></thead><tbody>{categories.map((cat) => (<tr key={cat._id} className="border-b"><td className="p-3 font-medium">{cat.name}</td><td className="p-3"><button onClick={() => handleDeleteCategory(cat._id)} className="p-2 bg-red-100 text-red-600 rounded"><Trash2 size={16} /></button></td></tr>))}</tbody></table></div>
          </div>
        </div>
      )}

      {activeTab === 'pages' && (
        <div className="container mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-md h-max sticky top-6">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><PlusCircle size={20} /> {editPageId ? 'Edit Page' : 'Add New Page'}</h2>
            <form onSubmit={handleAddPage} className="space-y-4">
              <input type="text" placeholder="Page Title (e.g. About Us)" value={pageTitle} onChange={(e) => setPageTitle(e.target.value)} required className="w-full px-3 py-2 border rounded" />
              <textarea placeholder="Page Content (HTML ya Text)" value={pageContent} onChange={(e) => setPageContent(e.target.value)} required rows="6" className="w-full px-3 py-2 border rounded"></textarea>
              <textarea placeholder="Meta Description (SEO - 150 chars)" value={pageMetaDescription} onChange={(e) => setPageMetaDescription(e.target.value)} rows="2" className="w-full px-3 py-2 border rounded"></textarea>
              <input type="text" placeholder="Tags (comma separated)" value={pageTags} onChange={(e) => setPageTags(e.target.value)} className="w-full px-3 py-2 border rounded" />
              <div className="flex gap-2">
                <button type="submit" className="flex-1 bg-brozentoRed text-white font-bold py-2 rounded">{editPageId ? 'Update Page' : 'Add Page'}</button>
                {editPageId && (<button type="button" onClick={() => { setEditPageId(null); setPageTitle(''); setPageContent(''); setPageMetaDescription(''); setPageTags(''); }} className="bg-gray-300 px-4 py-2 rounded">Cancel</button>)}
              </div>
            </form>
          </div>
          <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-xl font-bold mb-4">All Pages ({pages.length})</h2>
            <div className="overflow-x-auto"><table className="w-full text-left"><thead><tr className="bg-gray-100 border-b"><th className="p-3 text-sm font-semibold">Title</th><th className="p-3 text-sm font-semibold">URL</th><th className="p-3 text-sm font-semibold">Actions</th></tr></thead>
              <tbody>{pages.map((page) => (<tr key={page._id} className="border-b"><td className="p-3 font-medium">{page.title}</td><td className="p-3 text-gray-500">/page/{page.slug}</td><td className="p-3 flex gap-2"><button onClick={() => handleEditPage(page)} className="p-2 bg-blue-100 text-blue-600 rounded"><Edit size={16} /></button><button onClick={() => handleDeletePage(page._id)} className="p-2 bg-red-100 text-red-600 rounded"><Trash2 size={16} /></button></td></tr>))}</tbody></table></div>
            <p className="text-xs text-gray-500 mt-3">Page banane ke baad usko Header / Footer me dikhane ke liye <b>Theme Editor</b> me ja ke tick lagao.</p>
          </div>
        </div>
      )}

      {activeTab === 'messages' && (
        <div className="container mx-auto p-6">
          <h2 className="text-2xl font-bold mb-6">Contact Messages</h2>
          {messagesLoading ? <p>Loading...</p> : messages.length === 0 ? <p className="text-gray-500">No messages yet.</p> : (
            <div className="grid grid-cols-1 gap-4">{messages.map((msg) => (<div key={msg._id} className="bg-white p-6 rounded-xl shadow-sm border"><div className="flex justify-between mb-2"><div><h3 className="font-bold text-lg">{msg.name}</h3><p className="text-sm text-gray-500">{msg.email}</p></div><p className="text-sm text-gray-500">{new Date(msg.createdAt).toLocaleString()}</p></div><p className="text-gray-700 bg-gray-50 p-4 rounded-lg mb-4">{msg.message}</p><button onClick={() => handleDeleteMessage(msg._id)} className="text-red-500 text-sm font-semibold flex items-center gap-1"><Trash2 size={16} /> Delete</button></div>))}</div>
          )}
        </div>
      )}

      {activeTab === 'reviews' && (
        <div className="container mx-auto p-6">
          <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>
          {reviewsLoading ? <p>Loading...</p> : reviews.length === 0 ? <p className="text-gray-500">No reviews yet.</p> : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">{reviews.map((review) => (<div key={review._id} className="bg-white p-6 rounded-xl shadow-sm border flex flex-col justify-between"><div><div className="flex items-center gap-2 mb-3"><div className="w-8 h-8 bg-brozentoRed text-white rounded-full flex items-center justify-center font-bold text-sm">{review.userName.charAt(0).toUpperCase()}</div><div><p className="font-semibold">{review.userName}</p><div className="flex">{[...Array(5)].map((_, i) => (<Star key={i} size={12} fill={i < review.rating ? "currentColor" : "none"} className={i < review.rating ? "text-yellow-500" : "text-gray-300"} />))}</div></div></div><p className="text-gray-600 text-sm mb-4">{review.comment}</p></div><div className="flex justify-between border-t pt-3"><p className="text-xs text-gray-400">{new Date(review.createdAt).toLocaleDateString()}</p><button onClick={() => handleDeleteReview(review._id)} className="text-red-500 text-sm font-semibold flex items-center gap-1"><Trash2 size={14} /> Delete</button></div></div>))}</div>
          )}
        </div>
      )}

      {activeTab === 'theme' && (
        <div className="container mx-auto p-6 max-w-4xl">
          <div className="bg-white p-8 rounded-xl shadow-md">
            <h2 className="text-2xl font-bold mb-2 flex items-center gap-2"><Palette size={24} /> Theme Editor - Shopify Style</h2>
            <p className="text-gray-500 text-sm mb-6">Yahan se Header Menu, Footer aur Home Page ka pura layout control karo. Save karte hi site pe lag jayega.</p>
            <form onSubmit={handleUpdateSettings} className="space-y-8">

              <div className="bg-gray-50 p-4 rounded-lg border">
                <h3 className="font-bold mb-3">1. Header / Menu - Shopify jesa</h3>
                <label className="flex items-center gap-2 text-sm font-medium mb-3">
                  <input type="checkbox" checked={siteSettings.headerShowPages ?? true} onChange={(e) => setSiteSettings({ ...siteSettings, headerShowPages: e.target.checked })} />
                  Header me Pages dikhao
                </label>
                <p className="text-xs text-gray-500 mb-2">Neeche tick lagao - kon sa page Header me aaye:</p>
                {pages.length === 0 ? <p className="text-xs text-gray-400">Abhi koi page nahi bana. Pehle Pages Tab se page banao.</p> : (
                  <div className="space-y-2">
                    {pages.map(p => (
                      <label key={p._id} className="flex items-center justify-between bg-white border px-3 py-2 rounded text-sm">
                        <span className="flex items-center gap-2"><input type="checkbox" checked={(siteSettings.headerMenuIds || []).includes(p._id) || (siteSettings.headerMenuIds || []).length === 0} onChange={() => toggleMenuId('headerMenuIds', p._id)} /> {p.title} <span className="text-gray-400 text-xs">/page/{p.slug}</span></span>
                        <a href={`/page/${p.slug}`} target="_blank" rel="noreferrer" className="text-blue-600 flex items-center gap-1 text-xs"><Eye size={14} /> View</a>
                      </label>
                    ))}
                    <p className="text-[11px] text-gray-400">Note: Agar kisi pe tick nahi lagaya to sab pages Header me aa jayenge. Specific chahiye to tick lagao.</p>
                  </div>
                )}
              </div>

              <div className="bg-gray-50 p-4 rounded-lg border">
                <h3 className="font-bold mb-3">2. Hero Banner</h3>
                <div className="space-y-3 text-sm">
                  <label className="flex items-center gap-2 font-medium"><input type="checkbox" checked={siteSettings.heroShowTitle ?? true} onChange={(e) => setSiteSettings({ ...siteSettings, heroShowTitle: e.target.checked })} /> Title dikhao</label>
                  <label className="flex items-center gap-2 font-medium"><input type="checkbox" checked={siteSettings.heroShowSubtitle ?? true} onChange={(e) => setSiteSettings({ ...siteSettings, heroShowSubtitle: e.target.checked })} /> Subtitle dikhao</label>
                  <label className="flex items-center gap-2 font-medium"><input type="checkbox" checked={siteSettings.heroShowButton ?? true} onChange={(e) => setSiteSettings({ ...siteSettings, heroShowButton: e.target.checked })} /> Button dikhao</label>
                  <div className="grid grid-cols-2 gap-3">
                    <div><label className="block text-xs font-semibold mb-1">Badge Text</label><input type="text" value={siteSettings.heroBadgeText || ''} onChange={(e) => setSiteSettings({ ...siteSettings, heroBadgeText: e.target.value })} className="w-full px-3 py-2 border rounded" /></div>
                    <div><label className="block text-xs font-semibold mb-1">Button Text</label><input type="text" value={siteSettings.heroButtonText || ''} onChange={(e) => setSiteSettings({ ...siteSettings, heroButtonText: e.target.value })} className="w-full px-3 py-2 border rounded" /></div>
                    <div><label className="block text-xs font-semibold mb-1">Button Link</label><input type="text" value={siteSettings.heroButtonLink || ''} onChange={(e) => setSiteSettings({ ...siteSettings, heroButtonLink: e.target.value })} className="w-full px-3 py-2 border rounded" placeholder="/shop" /></div>
                    <div><label className="block text-xs font-semibold mb-1">Text Position</label><select value={siteSettings.heroTextAlign || 'left'} onChange={(e) => setSiteSettings({ ...siteSettings, heroTextAlign: e.target.value })} className="w-full px-3 py-2 border rounded"><option value="left">Left</option><option value="center">Center</option><option value="right">Right</option></select></div>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg border">
                <h3 className="font-bold mb-3">3. Home Page - Sections ON / OFF</h3>
                <div className="space-y-2 text-sm">
                  {[
                    ['homeShowHero', 'Hero Banner'],
                    ['homeShowCategories', 'Category Circles'],
                    ['homeShowTrending', 'Trending Products'],
                    ['homeShowWhyUs', 'Why Us Section'],
                    ['homeShowReviews', 'Customer Reviews Section'],
                    ['homeShowInstagram', 'Instagram Feed Section'], // NAYA
                  ].map(([key, label]) => (
                    <label key={key} className="flex items-center gap-2 font-medium"><input type="checkbox" checked={siteSettings[key] ?? true} onChange={(e) => setSiteSettings({ ...siteSettings, [key]: e.target.checked })} /> {label}</label>
                  ))}
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div><label className="block text-xs font-semibold mb-1">Trending me kitne Products?</label><select value={siteSettings.homeTrendingCount || 8} onChange={(e) => setSiteSettings({ ...siteSettings, homeTrendingCount: Number(e.target.value) })} className="w-full px-3 py-2 border rounded"><option value={4}>4 Products</option><option value={8}>8 Products</option><option value={12}>12 Products</option></select></div>
                  <div><label className="block text-xs font-semibold mb-1">Why Us Title</label><input type="text" value={siteSettings.homeWhyUsTitle || ''} onChange={(e) => setSiteSettings({ ...siteSettings, homeWhyUsTitle: e.target.value })} className="w-full px-3 py-2 border rounded" /></div>
                </div>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg border">
                <h3 className="font-bold mb-3">4. Footer - Puri Setting</h3>
                <div className="space-y-4">
                  <div><label className="block text-xs font-semibold mb-1">Footer About Text</label><textarea value={siteSettings.footerAbout || ''} onChange={(e) => setSiteSettings({ ...siteSettings, footerAbout: e.target.value })} rows="2" className="w-full px-3 py-2 border rounded" /></div>
                  <div className="grid grid-cols-2 gap-4">
                    <div><label className="block text-xs font-semibold mb-1">Footer Email</label><input type="text" value={siteSettings.footerEmail || ''} onChange={(e) => setSiteSettings({ ...siteSettings, footerEmail: e.target.value })} className="w-full px-3 py-2 border rounded" placeholder="info@brozento.com" /></div>
                    <div><label className="block text-xs font-semibold mb-1">Footer Phone</label><input type="text" value={siteSettings.footerPhone || ''} onChange={(e) => setSiteSettings({ ...siteSettings, footerPhone: e.target.value })} className="w-full px-3 py-2 border rounded" placeholder="0300-1234567" /></div>
                  </div>
                  <div><label className="block text-xs font-semibold mb-1">Copyright Text</label><input type="text" value={siteSettings.footerCopyright || ''} onChange={(e) => setSiteSettings({ ...siteSettings, footerCopyright: e.target.value })} className="w-full px-3 py-2 border rounded" /></div>
                  <div className="flex flex-wrap gap-4 text-sm">
                    <div><label className="block text-xs font-semibold mb-1">Footer Background</label><input type="color" value={siteSettings.footerBgColor || '#1a1a1a'} onChange={(e) => setSiteSettings({ ...siteSettings, footerBgColor: e.target.value })} className="w-full h-10 p-1 border rounded cursor-pointer" /></div>
                    <label className="flex items-center gap-2 font-medium mt-5"><input type="checkbox" checked={siteSettings.footerShowNewsletter ?? true} onChange={(e) => setSiteSettings({ ...siteSettings, footerShowNewsletter: e.target.checked })} /> Newsletter / WhatsApp Box</label>
                    <label className="flex items-center gap-2 font-medium mt-5"><input type="checkbox" checked={siteSettings.footerShowContact ?? true} onChange={(e) => setSiteSettings({ ...siteSettings, footerShowContact: e.target.checked })} /> Contact Column</label>
                    <label className="flex items-center gap-2 font-medium mt-5"><input type="checkbox" checked={siteSettings.footerShowQuickLinks ?? true} onChange={(e) => setSiteSettings({ ...siteSettings, footerShowQuickLinks: e.target.checked })} /> Quick Links Column</label>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-600 mb-2">Footer ke Information Column me kon se pages aayen? Tick lagao:</p>
                    {pages.length === 0 ? <p className="text-xs text-gray-400">Abhi koi page nahi hai.</p> : (
                      <div className="space-y-2">{pages.map(p => (
                        <label key={p._id} className="flex items-center justify-between bg-white border px-3 py-2 rounded text-sm">
                          <span className="flex items-center gap-2"><input type="checkbox" checked={(siteSettings.footerMenuIds || []).includes(p._id) || (siteSettings.footerMenuIds || []).length === 0} onChange={() => toggleMenuId('footerMenuIds', p._id)} /> {p.title} <span className="text-gray-400 text-xs">/page/{p.slug}</span></span>
                          <span className="flex gap-2"><a href={`/page/${p.slug}`} target="_blank" rel="noreferrer" className="text-blue-600 text-xs">View</a><button type="button" onClick={() => handleDeletePage(p._id)} className="text-red-500 text-xs font-bold">Delete</button></span>
                        </label>
                      ))}</div>
                    )}
                  </div>
                </div>
              </div>

              <button type="submit" className="w-full bg-brozentoRed text-white font-bold py-3 rounded-lg hover:bg-red-700">Save Theme Settings</button>
            </form>
          </div>
        </div>
      )}

      {activeTab === 'settings' && (
        <div className="container mx-auto p-6 max-w-4xl">
          <div className="bg-white p-8 rounded-xl shadow-md">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2"><SettingsIcon size={24} /> Website Settings</h2>
            <form onSubmit={handleUpdateSettings} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-semibold mb-1">Site Name</label><input type="text" value={siteSettings.siteName || ''} onChange={(e) => setSiteSettings({ ...siteSettings, siteName: e.target.value })} className="w-full px-4 py-2 border rounded-lg" /></div>
                <div><label className="block text-sm font-semibold mb-1">Logo</label><div className="flex gap-2"><input type="text" value={siteSettings.logoUrl || ''} onChange={(e) => setSiteSettings({ ...siteSettings, logoUrl: e.target.value })} className="w-full px-4 py-2 border rounded-lg" placeholder="https://..." /><label className="bg-gray-200 px-3 py-2 rounded-lg cursor-pointer flex items-center"><Upload size={18} /><input type="file" className="hidden" accept="image/*" onChange={async (e) => { if (e.target.files[0]) { const url = await uploadImageToCloudinary(e.target.files[0]); if (url) setSiteSettings({ ...siteSettings, logoUrl: url }); } }} /></label></div></div>
              </div>
              
              {/* YEH NAYA HAI - INSTAGRAM LINK */}
              <div>
                <label className="block text-sm font-semibold mb-1">Instagram Profile URL</label>
                <input type="text" value={siteSettings.instagramUrl || ''} onChange={(e) => setSiteSettings({ ...siteSettings, instagramUrl: e.target.value })} className="w-full px-4 py-2 border rounded-lg" placeholder="https://instagram.com/brozento" />
              </div>

              <div className="bg-gray-50 p-4 rounded-lg border"><h3 className="font-bold mb-2">Top Bar (Marquee)</h3><div className="grid grid-cols-1 md:grid-cols-3 gap-4"><div className="md:col-span-3"><label className="block text-xs font-semibold mb-1">Marquee Text</label><input type="text" value={siteSettings.topBarText || ''} onChange={(e) => setSiteSettings({ ...siteSettings, topBarText: e.target.value })} className="w-full px-3 py-2 border rounded" /></div><div><label className="block text-xs font-semibold mb-1">Background Color</label><input type="color" value={siteSettings.topBarBgColor || '#1a1a1a'} onChange={(e) => setSiteSettings({ ...siteSettings, topBarBgColor: e.target.value })} className="w-full h-10 p-1 border rounded cursor-pointer" /></div><div><label className="block text-xs font-semibold mb-1">Text Color</label><input type="color" value={siteSettings.topBarTextColor || '#ffffff'} onChange={(e) => setSiteSettings({ ...siteSettings, topBarTextColor: e.target.value })} className="w-full h-10 p-1 border rounded cursor-pointer" /></div></div></div>
              <div className="bg-gray-50 p-4 rounded-lg border"><h3 className="font-bold mb-2">Hero Banner</h3><div className="space-y-4"><div><label className="block text-xs font-semibold mb-1">Hero Title</label><input type="text" value={siteSettings.heroTitle || ''} onChange={(e) => setSiteSettings({ ...siteSettings, heroTitle: e.target.value })} className="w-full px-3 py-2 border rounded" /></div><div><label className="block text-xs font-semibold mb-1">Hero Subtitle</label><input type="text" value={siteSettings.heroSubtitle || ''} onChange={(e) => setSiteSettings({ ...siteSettings, heroSubtitle: e.target.value })} className="w-full px-3 py-2 border rounded" /></div><div className="grid grid-cols-2 gap-4"><div><label className="block text-xs font-semibold mb-1">Title Color</label><input type="color" value={siteSettings.heroTitleColor || '#ffffff'} onChange={(e) => setSiteSettings({ ...siteSettings, heroTitleColor: e.target.value })} className="w-full h-10 p-1 border rounded cursor-pointer" /></div><div><label className="block text-xs font-semibold mb-1">Background Color</label><input type="color" value={siteSettings.heroBgColor || '#c40000'} onChange={(e) => setSiteSettings({ ...siteSettings, heroBgColor: e.target.value })} className="w-full h-10 p-1 border rounded cursor-pointer" /></div></div><div><label className="block text-xs font-semibold mb-1">Hero Image URLs (Comma Separated)</label><div className="flex gap-2"><textarea value={siteSettings.heroImages?.join(', ') || ''} onChange={(e) => setSiteSettings({ ...siteSettings, heroImages: e.target.value.split(',').map(u => u.trim()) })} rows="2" className="w-full px-3 py-2 border rounded" /><label className="bg-gray-200 px-3 py-2 rounded-lg cursor-pointer flex items-center h-full"><Upload size={18} /><input type="file" className="hidden" accept="image/*" multiple onChange={async (e) => { const files = Array.from(e.target.files); const urls = []; for (const file of files) { const url = await uploadImageToCloudinary(file); if (url) urls.push(url); } if (urls.length > 0) setSiteSettings({ ...siteSettings, heroImages: [...(siteSettings.heroImages || []), ...urls] }); }} /></label></div></div><div><label className="block text-xs font-semibold mb-1">Hero Video URL</label><input type="text" value={siteSettings.heroVideoUrl || ''} onChange={(e) => setSiteSettings({ ...siteSettings, heroVideoUrl: e.target.value })} className="w-full px-3 py-2 border rounded" /></div></div></div>
              <div><label className="block text-sm font-semibold mb-1">WhatsApp Number</label><input type="text" value={siteSettings.whatsappNumber || ''} onChange={(e) => setSiteSettings({ ...siteSettings, whatsappNumber: e.target.value })} className="w-full px-4 py-2 border rounded-lg" /></div>
              <button type="submit" className="w-full bg-brozentoRed text-white font-bold py-3 rounded-lg hover:bg-red-700 mt-4">Save Settings</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;