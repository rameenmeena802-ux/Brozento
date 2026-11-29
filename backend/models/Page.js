const mongoose = require('mongoose');

const pageSchema = new mongoose.Schema({
  title: { type: String, required: true }, // Page ka naam (e.g. About Us)
  slug: { type: String, required: true, unique: true }, // URL (e.g. about-us) - Frontend se auto banega
  content: { type: String, required: true }, // Page ka content (HTML ya Text)
  metaDescription: { type: String, default: "" }, // NAYA (SEO ke liye)
  tags: [{ type: String }], // NAYA
}, { timestamps: true });

module.exports = mongoose.model('Page', pageSchema);