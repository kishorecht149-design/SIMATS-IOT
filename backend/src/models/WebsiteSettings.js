const mongoose = require('mongoose');

const websiteSettingsSchema = new mongoose.Schema({
  siteName: { type: String, required: true, default: 'SIMATS IoT Expo' },
  tagline: String,
  logo: { url: String, publicId: String },
  favicon: { url: String, publicId: String },
  primaryColor: { type: String, default: '#0047AB' },
  accentColor: { type: String, default: '#FFD700' },
  socialLinks: {
    facebook: String,
    instagram: String,
    twitter: String,
    linkedin: String,
    youtube: String,
    github: String
  },
  contactInfo: {
    email: String,
    phone: String,
    address: String,
    mapUrl: String
  },
  metaTitle: String,
  metaDescription: String,
  maintenanceMode: { type: Boolean, default: false },
  footerText: String,
  analyticsId: String,
  cookieConsent: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('WebsiteSettings', websiteSettingsSchema);
