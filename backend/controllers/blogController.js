const Blog = require('../models/Blog');

// Saare blogs get karein (Public + Admin)
exports.getBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find({ isPublished: true }).sort({ createdAt: -1 });
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Single blog get karein (Slug se)
exports.getBlogBySlug = async (req, res) => {
  try {
    const blog = await Blog.findOne({ slug: req.params.slug });
    if (!blog) return res.status(404).json({ message: 'Blog not found' });
    res.json(blog);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Naya blog add karein (Admin)
exports.addBlog = async (req, res) => {
  try {
    const { title, slug, content, image, author, metaDescription, tags, keyphrase, isPublished } = req.body;
    const existing = await Blog.findOne({ slug });
    if (existing) return res.status(400).json({ message: 'Blog URL already exists' });
    
    const blog = new Blog({ title, slug, content, image, author, metaDescription, tags, keyphrase, isPublished });
    await blog.save();
    res.status(201).json(blog);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Blog update karein (Admin)
exports.updateBlog = async (req, res) => {
  try {
    const blog = await Blog.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(blog);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Blog delete karein (Admin)
exports.deleteBlog = async (req, res) => {
  try {
    await Blog.findByIdAndDelete(req.params.id);
    res.json({ message: 'Blog deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};