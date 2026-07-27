const mongoose = require('mongoose');

const registrationSchema = new mongoose.Schema({
  registrationId: { type: String, unique: true, required: true },
  event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  status: { type: String, enum: ['pending', 'approved', 'rejected', 'waitlisted', 'checked_in'], default: 'pending' },
  personalDetails: {
    fullName: String,
    email: String,
    phone: String,
    gender: String,
    city: String
  },
  collegeDetails: {
    collegeName: String,
    department: String,
    year: String,
    collegeIdUrl: String,
    collegeIdPublicId: String
  },
  teamDetails: {
    isTeam: { type: Boolean, default: false },
    teamName: String,
    leader: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    members: [{
      name: String,
      email: String,
      phone: String,
      department: String,
      year: String,
      college: String
    }]
  },
  projectDetails: {
    title: String,
    domain: String,
    abstract: String,
    abstractFileUrl: String,
    powerRequired: Boolean,
    internetRequired: Boolean,
    accommodation: Boolean,
    foodPreference: String
  },
  uploads: {
    photoUrl: String,
    photoPublicId: String
  },
  qrCodeUrl: String,
  qrCodeData: String,
  receiptUrl: String,
  confirmationEmailSent: { type: Boolean, default: false },
  declarationAccepted: { type: Boolean, default: true },
  paymentStatus: { type: String, enum: ['free', 'paid', 'pending'], default: 'free' },
  checkedInAt: Date,
  checkedInBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin' },
  adminNotes: String
}, { timestamps: true });

registrationSchema.index({ registrationId: 1 });
registrationSchema.index({ event: 1 });
registrationSchema.index({ user: 1 });
registrationSchema.index({ status: 1 });

module.exports = mongoose.model('Registration', registrationSchema);
