import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { ArrowRight } from 'lucide-react';

const BlogList = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://brozento-backend.vercel.app/api/blogs')
      .then(res => res.json())
      .then(data => { setBlogs(data); setLoading(false); })
      .catch(err => console.error(err));
  }, []);

  if (loading) return <div><Navbar /><p className="text-center py-20">Loading blogs...</p></div>;

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Navbar />
      <div className="container mx-auto px-4 py-16 max-w-5xl">
        <h1 className="text-4xl font-extrabold text-brozentoDark text-center mb-12">Brozento Blog</h1>
        
        {blogs.length === 0 ? (
          <p className="text-center text-gray-500">No blogs published yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {blogs.map((blog) => (
              <div key={blog._id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition">
                {blog.image && (
                  <img src={blog.image} alt={blog.title} className="w-full h-48 object-cover" />
                )}
                <div className="p-6">
                  <p className="text-xs text-brozentoRed font-bold mb-2">{new Date(blog.createdAt).toLocaleDateString()}</p>
                  <h2 className="text-xl font-bold text-brozentoDark mb-2">{blog.title}</h2>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{blog.metaDescription || blog.content.substring(0, 100)}...</p>
                  <Link to={`/blog/${blog.slug}`} className="text-brozentoRed font-bold flex items-center gap-1 hover:underline">
                    Read More <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BlogList;