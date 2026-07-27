const mongoose = require('mongoose');

const gallerySchema = new mongoose.Schema({
  albumName: { type: String, required: true },
  slug: { type: String, unique: true, required: true },
  description: String,
  event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event' },
  coverImage: { url: String, publicId: String },
  images: [{ url: String, publicId: String, caption: String, order: Number }],
  videos: [{ url: String, thumbnailUrl: String, title: String, platform: String }],
  category: { type: String, enum: ['event', 'lab', 'achievement', 'general'], required: true },
  isFeatured: { type: Boolean, default: false },
  isPublished: { type: Boolean, default: false },
  order: { type: Number, default: 0 },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin' }
}, { timestamps: true });

gallerySchema.index({ slug: 1 });
gallerySchema.index({ category: 1 });
gallerySchema.index({ isFeatured: 1 });

module.exports = mongoose.model('Gallery', gallerySchema);
