const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { roleCheck } = require('../middleware/roleCheck');
const {
    getMyActivity,
    getAllActivity
} = require('../controllers/activityController');

// Protected routes
router.get('/', protect, getMyActivity);
router.get('/all', protect, roleCheck('admin'), getAllActivity);

module.exports = router;
