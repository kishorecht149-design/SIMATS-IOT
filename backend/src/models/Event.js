const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, unique: true, required: true },
  banner: { url: String },
  bannerPublicId: String,
  gallery: [{ url: String, publicId: String }],
  description: String, // Rich text
  shortDescription: String,
  venue: String,
  date: Date,
  endDate: Date,
  time: String,
  registrationDeadline: Date,
  isRegistrationOpen: { type: Boolean, default: false },
  status: { type: String, enum: ['draft', 'published', 'archived', 'completed'], default: 'draft' },
  maxParticipants: Number,
  registrationType: { type: String, enum: ['individual', 'team'] },
  maxTeamSize: Number,
  minTeamSize: Number,
  rules: String, // Rich text
  eligibility: String, // Rich text
  domains: [String],
  prizes: [{ position: String, prize: String, amount: Number, description: String }],
  judges: [{ name: String, title: String, organization: String, photo: String }],
  sponsors: [{ name: String, logo: String, url: String, tier: String }],
  downloads: [{ name: String, url: String, type: { type: String } }],
  faqs: [{ question: String, answer: String }],
  contactPerson: { name: String, email: String, phone: String },
  tags: [String],
  viewCount: { type: Number, default: 0 },
  registrationCount: { type: Number, default: 0 },
  isFeatured: { type: Boolean, default: false },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin' },
  updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin' },
  publishedAt: Date
}, { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } });

eventSchema.virtual('isUpcoming').get(function() {
  return this.date > Date.now();
});

eventSchema.virtual('isPast').get(function() {
  return this.endDate ? this.endDate < Date.now() : this.date < Date.now();
});

eventSchema.virtual('spotsLeft').get(function() {
  if (!this.maxParticipants) return null;
  return Math.max(0, this.maxParticipants - this.registrationCount);
});

eventSchema.index({ slug: 1 });
eventSchema.index({ status: 1 });
eventSchema.index({ date: 1 });
eventSchema.index({ isFeatured: 1 });

module.exports = mongoose.model('Event', eventSchema);
