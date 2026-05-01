const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['user', 'chef', 'admin'], default: 'user' },
  status: { type: String, enum: ['active', 'banned'], default: 'active' },
  profilePhoto: { type: String, default: '' },
  bio: { type: String, default: '' },
  location: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);