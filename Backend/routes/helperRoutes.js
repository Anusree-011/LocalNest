const express = require('express');
const router = express.Router();
const { getHelpers, registerHelper, updateStatus } = require('../controllers/helperController');
const { protect, authorizeRoles } = require('../middleware/auth');

router.get('/', getHelpers);
router.post('/', protect, authorizeRoles('helper', 'admin'), registerHelper);
router.patch('/:id/status', protect, authorizeRoles('helper', 'admin'), updateStatus);

module.exports = router;