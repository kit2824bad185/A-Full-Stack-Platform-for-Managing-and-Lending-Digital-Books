const ActivityLog = require('../models/ActivityLog');

// @desc    Get user's activity logs
// @route   GET /api/activity
// @access  Private
const getMyActivity = async (req, res, next) => {
    try {
        const { page = 1, limit = 20 } = req.query;

        const total = await ActivityLog.countDocuments({ user: req.user._id });
        const activities = await ActivityLog.find({ user: req.user._id })
            .populate('relatedBook', 'title coverImage')
            .sort({ createdAt: -1 })
            .limit(parseInt(limit))
            .skip((parseInt(page) - 1) * parseInt(limit));

        res.json({
            activities,
            page: parseInt(page),
            pages: Math.ceil(total / limit),
            total
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get all activity logs (admin)
// @route   GET /api/activity/all
// @access  Private/Admin
const getAllActivity = async (req, res, next) => {
    try {
        const { page = 1, limit = 50, action } = req.query;
        const query = {};

        if (action) {
            query.action = action;
        }

        const total = await ActivityLog.countDocuments(query);
        const activities = await ActivityLog.find(query)
            .populate('user', 'name email avatar')
            .populate('relatedBook', 'title coverImage')
            .sort({ createdAt: -1 })
            .limit(parseInt(limit))
            .skip((parseInt(page) - 1) * parseInt(limit));

        res.json({
            activities,
            page: parseInt(page),
            pages: Math.ceil(total / limit),
            total
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getMyActivity,
    getAllActivity
};
