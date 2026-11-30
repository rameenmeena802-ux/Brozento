const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  content: { type: String, required: true }, // HTML content
  image: { type: String, default: "" }, // Featured image
  author: { type: String, default: "Brozento Team" },
  
  // SEO Fields
  metaDescription: { type: String, default: "" },
  tags: [{ type: String }],
  keyphrase: { type: String, default: "" }, // Focus keyword
  
  isPublished: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Blog', blogSchema);