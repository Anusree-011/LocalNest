const Helper = require('../models/Helper');

// GET /api/helpers?town=Kanhangad&category=plumber&lat=...&lng=...&radius=5000
exports.getHelpers = async (req, res) => {
    try {
        const { town, category, lat, lng, radius = 5000 } = req.query;
        const filter = {};

        if (category) filter.category = category;
        if (town && (!lat || !lng)) filter.town = new RegExp(`^${town}$`, 'i');

        if (lat && lng) {
            filter.location = {
                $near: {
                    $geometry: {
                        type: 'Point',
                        coordinates: [parseFloat(lng), parseFloat(lat)]
                    },
                    $maxDistance: parseInt(radius, 10)
                }
            };
        }

        const helpers = await Helper.find(filter);
        res.json(helpers);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// POST /api/helpers (Helper registers their work profile)
exports.registerHelper = async (req, res) => {
    try {
        const { name, category, phone, town, address, visitingCharge, workingHours, lng, lat } = req.body;

        const helper = await Helper.create({
            userId: req.user.id,
            name,
            category,
            phone,
            town,
            address,
            visitingCharge,
            workingHours,
            location: { type: 'Point', coordinates: [parseFloat(lng), parseFloat(lat)] }
        });

        res.status(201).json(helper);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// PATCH /api/helpers/:id/status (Toggle Available Now / Busy / Offline)
exports.updateStatus = async (req, res) => {
    try {
        const helper = await Helper.findByIdAndUpdate(
            req.params.id,
            { status: req.body.status },
            { new: true }
        );
        if (!helper) return res.status(404).json({ message: 'Helper not found' });
        res.json(helper);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};