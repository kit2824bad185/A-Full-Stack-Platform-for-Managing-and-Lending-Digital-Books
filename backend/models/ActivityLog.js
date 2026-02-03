const mongoose = require('mongoose');

const activityLogSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    action: {
        type: String,
        required: true,
        enum: [
            'BOOK_ADDED',
            'BOOK_UPDATED',
            'BOOK_DELETED',
            'BOOK_BORROWED',
            'BOOK_RETURNED',
            'PROFILE_UPDATED',
            'USER_REGISTERED'
        ]
    },
    details: {
        type: String,
        maxlength: [500, 'Details cannot be more than 500 characters']
    },
    relatedBook: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Book'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Index for quick queries
activityLogSchema.index({ user: 1, createdAt: -1 });
activityLogSchema.index({ createdAt: -1 });

module.exports = mongoose.model('ActivityLog', activityLogSchema);
