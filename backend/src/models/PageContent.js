const mongoose = require('mongoose');

const pageContentSchema = new mongoose.Schema({
  page: { type: String, enum: ['home', 'about', 'events', 'contact', 'privacy', 'terms', 'faq'], required: true, unique: true },
  sections: [{
    sectionId: String,
    name: String,
    type: String,
    isEnabled: { type: Boolean, default: true },
    order: Number,
    content: mongoose.Schema.Types.Mixed,
    updatedAt: Date,
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin' }
  }],
  isDraft: { type: Boolean, default: false },
  publishedAt: Date,
  publishedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin' },
  version: { type: Number, default: 1 }
}, { timestamps: true });

pageContentSchema.index({ page: 1 });

module.exports = mongoose.model('PageContent', pageContentSchema);
