const mongoose = require('mongoose');

const certificateSchema = new mongoose.Schema({
  registration: { type: mongoose.Schema.Types.ObjectId, ref: 'Registration' },
  event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event' },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  registrationId: String,
  recipientName: String,
  eventName: String,
  certificateType: { type: String, enum: ['participation', 'winner', 'merit'], required: true },
  position: String,
  templateUrl: String,
  certificateUrl: String,
  certificatePublicId: String,
  verificationCode: { type: String, unique: true, required: true },
  issuedAt: { type: Date, default: Date.now },
  downloadCount: { type: Number, default: 0 }
}, { timestamps: true });

certificateSchema.index({ verificationCode: 1 });
certificateSchema.index({ registration: 1 }, { unique: true, partialFilterExpression: { registration: { $exists: true } } });
certificateSchema.index({ registrationId: 1 });

module.exports = mongoose.model('Certificate', certificateSchema);
