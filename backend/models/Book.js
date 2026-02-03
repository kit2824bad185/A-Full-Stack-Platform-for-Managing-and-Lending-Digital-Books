const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please add a title'],
        trim: true,
        maxlength: [200, 'Title cannot be more than 200 characters']
    },
    author: {
        type: String,
        required: [true, 'Please add an author'],
        trim: true,
        maxlength: [100, 'Author name cannot be more than 100 characters']
    },
    genre: {
        type: String,
        required: [true, 'Please add a genre'],
        enum: [
            'Fiction',
            'Non-Fiction',
            'Science Fiction',
            'Fantasy',
            'Mystery',
            'Thriller',
            'Romance',
            'Horror',
            'Biography',
            'History',
            'Science',
            'Technology',
            'Self-Help',
            'Children',
            'Other'
        ]
    },
    description: {
        type: String,
        maxlength: [2000, 'Description cannot be more than 2000 characters']
    },
    isbn: {
        type: String,
        trim: true
    },
    coverImage: {
        type: String,
        default: 'https://via.placeholder.com/300x400?text=No+Cover'
    },
    coverImagePublicId: {
        type: String
    },
    fileUrl: {
        type: String,
        default: ''
    },
    filePublicId: {
        type: String
    },
    status: {
        type: String,
        enum: ['available', 'lent', 'unavailable'],
        default: 'available'
    },
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    currentBorrower: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        default: null
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

// Update the updatedAt field on save
bookSchema.pre('save', function (next) {
    this.updatedAt = Date.now();
    next();
});

// Index for search
bookSchema.index({ title: 'text', author: 'text', description: 'text' });

module.exports = mongoose.model('Book', bookSchema);
