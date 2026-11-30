import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft } from 'lucide-react';

const BlogDetail = () => {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://brozento-backend.vercel.app/api/blogs/${slug}`)
      .then(res => res.json())
      .then(data => { setBlog(data); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [slug]);

  if (loading) return <div><Navbar /><p className="text-center py-20">Loading...</p></div>;
  if (!blog || blog.message === 'Blog not found') return <div><Navbar /><p className="text-center py-20">Blog not found</p></div>;

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Helmet>
        <title>{blog.title} - Brozento Blog</title>
        <meta name="description" content={blog.metaDescription} />
        <meta name="keywords" content={blog.tags?.join(', ') || ''} />
      </Helmet>
      
      <Navbar />
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <Link to="/blog" className="inline-flex items-center gap-2 text-gray-500 hover:text-brozentoRed mb-8">
          <ArrowLeft size={18} /> Back to Blog
        </Link>
        
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-12">
          <h1 className="text-4xl font-extrabold text-brozentoDark mb-4">{blog.title}</h1>
          <p className="text-sm text-gray-500 mb-8">By {blog.author} | {new Date(blog.createdAt).toLocaleDateString()}</p>
          
          {blog.image && (
            <img src={blog.image} alt={blog.title} className="w-full h-96 object-cover rounded-xl mb-8" />
          )}
          
          <div 
            className="prose max-w-none text-gray-700 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: blog.content }} 
          />
        </div>
      </div>
    </div>
  );
};

export default BlogDetail;