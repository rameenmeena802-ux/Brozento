const express = require('express');
const router = express.Router();
const { getBlogs, getBlogBySlug, addBlog, updateBlog, deleteBlog } = require('../controllers/blogController');

router.get('/', getBlogs);
router.get('/:slug', getBlogBySlug);
router.post('/', addBlog);
router.put('/:id', updateBlog);
router.delete('/:id', deleteBlog);

module.exports = router;