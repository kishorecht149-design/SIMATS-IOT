const mongoose = require('mongoose');

const mediaLibrarySchema = new mongoose.Schema({
  name: String,
  originalName: String,
  url: { type: String, required: true },
  publicId: { type: String, required: true },
  resourceType: { type: String, enum: ['image', 'video', 'pdf', 'document'], required: true },
  format: String,
  size: Number,
  width: Number,
  height: Number,
  duration: Number,
  folder: String,
  tags: [String],
  alt: String,
  caption: String,
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin' },
  usageCount: { type: Number, default: 0 }
}, { timestamps: true });

mediaLibrarySchema.index({ folder: 1 });
mediaLibrarySchema.index({ resourceType: 1 });
mediaLibrarySchema.index({ tags: 1 });

module.exports = mongoose.model('MediaLibrary', mediaLibrarySchema);
