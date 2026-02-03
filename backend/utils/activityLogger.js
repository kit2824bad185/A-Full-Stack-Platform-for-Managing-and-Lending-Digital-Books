const ActivityLog = require('../models/ActivityLog');

const logActivity = async (userId, action, details, relatedBookId = null) => {
    try {
        await ActivityLog.create({
            user: userId,
            action,
            details,
            relatedBook: relatedBookId
        });
    } catch (error) {
        console.error('Activity log error:', error);
    }
};

module.exports = { logActivity };
