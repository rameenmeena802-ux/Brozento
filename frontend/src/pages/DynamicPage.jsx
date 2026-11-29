import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const DynamicPage = () => {
  const { slug } = useParams();
  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPage = async () => {
      setLoading(true);
      try {
        // FIX: Saaf URL, koi space / Copy text nahi
        const res = await fetch(`https://brozento-backend.vercel.app/api/pages/${slug}`);
        if (res.ok) {
          const data = await res.json();
          // Agar backend array bhej de to pehla item lo, warna direct object
          setPage(Array.isArray(data) ? data[0] : data);
        } else {
          setPage(null);
        }
      } catch (error) {
        console.error(error);
        setPage(null);
      }
      setLoading(false);
    };
    fetchPage();
  }, [slug]);

  if (loading) return <div><Navbar /><p className="text-center py-20">Loading...</p></div>;
  if (!page) return (
    <div>
      <Navbar />
      <div className="text-center py-20 px-4">
        <h1 className="text-4xl font-extrabold mb-2">Page Not Found</h1>
        <p className="text-gray-500 mb-6">Ye page <b>/page/{slug}</b> nahi mila. Admin me check karo slug sahi hai ya nahi.</p>
        <Link to="/" className="bg-black text-white px-6 py-3 rounded-full font-bold">Back to Home</Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Navbar />
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-gray-100">
          <h1 className="text-4xl font-extrabold text-brozentoDark mb-6 border-b pb-4">{page.title}</h1>
          <div 
            className="prose max-w-none text-gray-700 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: page.content }} 
          />
        </div>
      </div>
    </div>
  );
};

export default DynamicPage;