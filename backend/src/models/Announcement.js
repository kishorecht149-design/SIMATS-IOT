const mongoose = require('mongoose');

const announcementSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true }, // Rich text
  type: { type: String, enum: ['banner', 'scrolling', 'popup', 'event_specific'], required: true },
  event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event' },
  isActive: { type: Boolean, default: true },
  isPinned: { type: Boolean, default: false },
  priority: { type: Number, default: 0 },
  scheduledAt: Date,
  expiresAt: Date,
  targetAudience: { type: String, enum: ['all', 'registered', 'admin'], default: 'all' },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin' }
}, { timestamps: true });

announcementSchema.index({ isActive: 1 });
announcementSchema.index({ type: 1 });
announcementSchema.index({ scheduledAt: 1 });

module.exports = mongoose.model('Announcement', announcementSchema);
