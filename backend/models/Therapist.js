const mongoose = require('mongoose');

const TherapistSchema = new mongoose.Schema({
  name: { type: String, required: true },
  specialty: { type: String },
  bio: { type: String },
  email: { type: String, required: true, unique: true },
  available: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Therapist', TherapistSchema);
