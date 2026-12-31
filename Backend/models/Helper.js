const mongoose = require('mongoose');

const helperSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // optional for public hospitals
  name: { type: String, required: true },
  category: {
    type: String,
    required: true,
    enum: ['plumber', 'electrician', 'carpenter', 'painter', 'cleaner', 'mechanic', 'hospital', 'pharmacy']
  },
  phone: { type: String, required: true },
  town: { type: String, required: true }, // e.g., "Kanhangad"
  address: { type: String, required: true },
  visitingCharge: { type: Number, default: 0 },
  workingHours: { type: String, default: '9:00 AM - 6:00 PM' },
  status: {
    type: String,
    enum: ['Available Now', 'Busy', 'Offline'],
    default: 'Available Now'
  },
  isEmergency: { type: Boolean, default: false }, // true for hospitals/pharmacies
  isVerified: { type: Boolean, default: false },
  location: {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: { type: [Number], required: true } // [longitude, latitude]
  }
}, { timestamps: true });

// Enables fast "find nearby" geospatial queries
helperSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Helper', helperSchema);