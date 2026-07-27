const mongoose = require('mongoose');

const winnerSchema = new mongoose.Schema({
  event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  registrationId: { type: mongoose.Schema.Types.ObjectId, ref: 'Registration' },
  teamName: String,
  projectTitle: String,
  collegeName: String,
  position: { type: String, enum: ['1', '2', '3', 'special'], required: true },
  prize: String,
  prizeAmount: Number,
  photo: { url: String, publicId: String },
  description: String,
  year: { type: String, required: true },
  isPublished: { type: Boolean, default: false },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin' }
}, { timestamps: true });

winnerSchema.index({ event: 1 });
winnerSchema.index({ year: 1 });
winnerSchema.index({ position: 1 });

module.exports = mongoose.model('Winner', winnerSchema);
