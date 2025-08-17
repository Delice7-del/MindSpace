const mongoose = require('mongoose');

const CheckInSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  mood: { type: String, required: true },
  notes: { type: String },
  date: { type: Date, default: Date.now },
});

module.exports = mongoose.model('CheckIn', CheckInSchema);
