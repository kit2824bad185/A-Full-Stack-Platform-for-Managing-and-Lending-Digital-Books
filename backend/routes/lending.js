const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { roleCheck } = require('../middleware/roleCheck');
const {
    borrowBook,
    returnBook,
    getMyBorrowed,
    getMyLent,
    getAllTransactions,
    getLendingStats
} = require('../controllers/lendingController');

// All routes are protected
router.use(protect);

// User routes
router.post('/borrow/:bookId', borrowBook);
router.post('/return/:transactionId', returnBook);
router.get('/my-borrowed', getMyBorrowed);
router.get('/my-lent', getMyLent);
router.get('/stats', getLendingStats);

// Admin routes
router.get('/transactions', roleCheck('admin'), getAllTransactions);

module.exports = router;
