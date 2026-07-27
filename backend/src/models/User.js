const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  phone: { type: String },
  password: { type: String, required: true, select: false },
  college: String,
  department: String,
  year: String,
  gender: String,
  city: String,
  avatar: { url: String, publicId: String },
  isEmailVerified: { type: Boolean, default: false },
  emailVerificationToken: String,
  refreshToken: String,
  passwordResetToken: String,
  passwordResetExpires: Date,
  registrations: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Registration' }]
}, { timestamps: true });

userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

userSchema.methods.generateAccessToken = function() {
  return jwt.sign({ id: this._id, type: 'user' }, process.env.JWT_ACCESS_SECRET, {
    expiresIn: process.env.JWT_ACCESS_EXPIRES_IN
  });
};

module.exports = mongoose.model('User', userSchema);
