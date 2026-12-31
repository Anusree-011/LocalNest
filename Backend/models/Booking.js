const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  helperId: { type: mongoose.Schema.Types.ObjectId, ref: 'Helper', required: true },
  date: { type: String, required: true },     // e.g., "2026-12-30"
  timeSlot: { type: String, required: true }, // e.g., "10:00 AM - 12:00 PM"
  issueNote: { type: String, default: '' },
  customerAddress: { type: String, required: true },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'completed', 'cancelled'],
    default: 'pending'
  }
}, { timestamps: true });

// Prevents two active bookings for the same helper, date, and slot
bookingSchema.index(
  { helperId: 1, date: 1, timeSlot: 1 },
  { unique: true, partialFilterExpression: { status: { $in: ['pending', 'confirmed'] } } }
);

module.exports = mongoose.model('Booking', bookingSchema);