const mongoose = require('mongoose');

const newsSchema = new mongoose.Schema({
  title: { type: String, required: true },
  summary: { type: String, required: true },
  town: { type: String, required: true },
  tag: { type: String, enum: ['Civic Alert', 'Health', 'Event', 'Local News'], default: 'Local News' },
  isPinned: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('News', newsSchema);