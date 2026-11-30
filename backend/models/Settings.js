const mongoose = require('mongoose');

const settingsSchema = new mongoose.Schema({
  // Basic Info
  siteName: { type: String, default: "BROZENTO" },
  logoUrl: { type: String, default: "" },
  
  // Top Bar (Marquee)
  topBarText: { type: String, default: "100% Advance Payment • Free Delivery All Over Pakistan" },
  topBarBgColor: { type: String, default: "#1a1a1a" },
  topBarTextColor: { type: String, default: "#ffffff" },
  
  // Hero Banner
  heroImages: [{ type: String }],
  heroTitle: { type: String, default: "Restaurant Taste At Your Home." },
  heroSubtitle: { type: String, default: "Premium restaurant masalas aur injectors." },
  heroTitleColor: { type: String, default: "#ffffff" },
  heroBgColor: { type: String, default: "#c40000" },
  heroVideoUrl: { type: String, default: "" },
  heroShowTitle: { type: Boolean, default: true },
  heroShowSubtitle: { type: Boolean, default: true },
  heroShowButton: { type: Boolean, default: true },
  heroButtonText: { type: String, default: "Shop Masalas" },
  heroButtonLink: { type: String, default: "/shop" },
  heroBadgeText: { type: String, default: "BROZENTO PREMIUM" },
  heroTextAlign: { type: String, default: "left" },
  heroOverlayOpacity: { type: Number, default: 0.45 },

  // Contact & Social
  whatsappNumber: { type: String, default: "923348248381" },
  instagramUrl: { type: String, default: "https://instagram.com" },

  // Header Menu Settings
  headerShowPages: { type: Boolean, default: true },
  headerMenuIds: [{ type: String }], // Array of Page IDs

  // Home Page Sections (ON/OFF)
  homeShowHero: { type: Boolean, default: true },
  homeShowCategories: { type: Boolean, default: true },
  homeShowTrending: { type: Boolean, default: true },
  homeTrendingCount: { type: Number, default: 8 },
  homeShowWhyUs: { type: Boolean, default: true },
  homeShowReviews: { type: Boolean, default: true },
  homeShowInstagram: { type: Boolean, default: true }, // NAYA
  homeWhyUsTitle: { type: String, default: 'Why Brozento?' },
  homeReviewsTitle: { type: String, default: 'What Our Customers Say' },

  // Footer Settings
  footerAbout: { type: String, default: 'Delivering premium restaurant masalas across Pakistan. Restaurant taste ab aapke ghar pe.' },
  footerEmail: { type: String, default: '' },
  footerPhone: { type: String, default: '' },
  footerBgColor: { type: String, default: '#1a1a1a' },
  footerCopyright: { type: String, default: '© 2026 Brozento Pakistan. All Rights Reserved. 100% Advance Payment Policy.' },
  footerShowNewsletter: { type: Boolean, default: true },
  footerShowContact: { type: Boolean, default: true },
  footerShowQuickLinks: { type: Boolean, default: true },
  footerMenuIds: [{ type: String }], // Array of Page IDs
});

module.exports = mongoose.model('Settings', settingsSchema);