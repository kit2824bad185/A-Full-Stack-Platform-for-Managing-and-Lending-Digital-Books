const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');
const {
    getBooks,
    getBook,
    createBook,
    updateBook,
    deleteBook,
    getMyBooks
} = require('../controllers/bookController');

// Public routes
router.get('/', getBooks);
router.get('/:id', getBook);

// Protected routes
router.get('/user/my-books', protect, getMyBooks);
router.post(
    '/',
    protect,
    upload.fields([
        { name: 'coverImage', maxCount: 1 },
        { name: 'bookFile', maxCount: 1 }
    ]),
    createBook
);
router.put(
    '/:id',
    protect,
    upload.fields([
        { name: 'coverImage', maxCount: 1 },
        { name: 'bookFile', maxCount: 1 }
    ]),
    updateBook
);
router.delete('/:id', protect, deleteBook);

module.exports = router;
