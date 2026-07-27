const mongoose = require('mongoose');

const faqSchema = new mongoose.Schema({
  question: { type: String, required: true },
  answer: { type: String, required: true }, // Rich text
  event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', default: null },
  category: String,
  order: { type: Number, default: 0 },
  isPublished: { type: Boolean, default: true },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin' }
}, { timestamps: true });

faqSchema.index({ event: 1 });
faqSchema.index({ isPublished: 1 });
faqSchema.index({ category: 1 });

module.exports = mongoose.model('FAQ', faqSchema);
