const Booking = require('../models/Booking');

// POST /api/bookings (User books a slot)
exports.createBooking = async (req, res) => {
    try {
        const { helperId, date, timeSlot, issueNote, customerAddress } = req.body;

        const booking = await Booking.create({
            userId: req.user.id,
            helperId,
            date,
            timeSlot,
            issueNote,
            customerAddress
        });

        res.status(201).json(booking);
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({ message: 'This slot is already booked. Choose another time.' });
        }
        res.status(400).json({ message: error.message });
    }
};

// PATCH /api/bookings/:id/status (Helper accepts/declines/completes)
exports.updateBookingStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const booking = await Booking.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        );
        if (!booking) return res.status(404).json({ message: 'Booking not found' });
        res.json(booking);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};