const Book = require('../models/Book');
const Transaction = require('../models/Transaction');
const { logActivity } = require('../utils/activityLogger');

// @desc    Borrow a book
// @route   POST /api/lending/borrow/:bookId
// @access  Private
const borrowBook = async (req, res, next) => {
    try {
        const book = await Book.findById(req.params.bookId);

        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        }

        // Check if book is available
        if (book.status !== 'available') {
            return res.status(400).json({ message: 'Book is not available for borrowing' });
        }

        // Cannot borrow own book
        if (book.owner.toString() === req.user._id.toString()) {
            return res.status(400).json({ message: 'Cannot borrow your own book' });
        }

        // Set due date (default 14 days)
        const dueDate = new Date();
        dueDate.setDate(dueDate.getDate() + (req.body.days || 14));

        // Create transaction
        const transaction = await Transaction.create({
            book: book._id,
            lender: book.owner,
            borrower: req.user._id,
            dueDate
        });

        // Update book status
        book.status = 'lent';
        book.currentBorrower = req.user._id;
        await book.save();

        await transaction.populate([
            { path: 'book', select: 'title author coverImage' },
            { path: 'lender', select: 'name email' },
            { path: 'borrower', select: 'name email' }
        ]);

        // Log activity for borrower
        await logActivity(
            req.user._id,
            'BOOK_BORROWED',
            `Borrowed: ${book.title}`,
            book._id
        );

        res.status(201).json(transaction);
    } catch (error) {
        next(error);
    }
};

// @desc    Return a book
// @route   POST /api/lending/return/:transactionId
// @access  Private
const returnBook = async (req, res, next) => {
    try {
        const transaction = await Transaction.findById(req.params.transactionId);

        if (!transaction) {
            return res.status(404).json({ message: 'Transaction not found' });
        }

        // Only borrower can return
        if (transaction.borrower.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not authorized to return this book' });
        }

        // Check if already returned
        if (transaction.status === 'returned') {
            return res.status(400).json({ message: 'Book already returned' });
        }

        // Update transaction
        transaction.status = 'returned';
        transaction.returnDate = new Date();
        await transaction.save();

        // Update book status
        const book = await Book.findById(transaction.book);
        book.status = 'available';
        book.currentBorrower = null;
        await book.save();

        await transaction.populate([
            { path: 'book', select: 'title author coverImage' },
            { path: 'lender', select: 'name email' },
            { path: 'borrower', select: 'name email' }
        ]);

        // Log activity
        await logActivity(
            req.user._id,
            'BOOK_RETURNED',
            `Returned: ${book.title}`,
            book._id
        );

        res.json(transaction);
    } catch (error) {
        next(error);
    }
};

// @desc    Get user's borrowed books
// @route   GET /api/lending/my-borrowed
// @access  Private
const getMyBorrowed = async (req, res, next) => {
    try {
        const { status } = req.query;
        const query = { borrower: req.user._id };

        if (status) {
            query.status = status;
        }

        const transactions = await Transaction.find(query)
            .populate('book', 'title author coverImage genre')
            .populate('lender', 'name email avatar')
            .sort({ borrowDate: -1 });

        res.json(transactions);
    } catch (error) {
        next(error);
    }
};

// @desc    Get user's lent books
// @route   GET /api/lending/my-lent
// @access  Private
const getMyLent = async (req, res, next) => {
    try {
        const { status } = req.query;
        const query = { lender: req.user._id };

        if (status) {
            query.status = status;
        }

        const transactions = await Transaction.find(query)
            .populate('book', 'title author coverImage genre')
            .populate('borrower', 'name email avatar')
            .sort({ borrowDate: -1 });

        res.json(transactions);
    } catch (error) {
        next(error);
    }
};

// @desc    Get all transactions (admin)
// @route   GET /api/lending/transactions
// @access  Private/Admin
const getAllTransactions = async (req, res, next) => {
    try {
        const { page = 1, limit = 20, status } = req.query;
        const query = {};

        if (status) {
            query.status = status;
        }

        const total = await Transaction.countDocuments(query);
        const transactions = await Transaction.find(query)
            .populate('book', 'title author coverImage')
            .populate('lender', 'name email')
            .populate('borrower', 'name email')
            .sort({ borrowDate: -1 })
            .limit(parseInt(limit))
            .skip((parseInt(page) - 1) * parseInt(limit));

        res.json({
            transactions,
            page: parseInt(page),
            pages: Math.ceil(total / limit),
            total
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get lending statistics
// @route   GET /api/lending/stats
// @access  Private
const getLendingStats = async (req, res, next) => {
    try {
        const userId = req.user._id;

        const [borrowed, lent, activeBorrowed, activeLent] = await Promise.all([
            Transaction.countDocuments({ borrower: userId }),
            Transaction.countDocuments({ lender: userId }),
            Transaction.countDocuments({ borrower: userId, status: 'active' }),
            Transaction.countDocuments({ lender: userId, status: 'active' })
        ]);

        res.json({
            totalBorrowed: borrowed,
            totalLent: lent,
            activeBorrowed,
            activeLent
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    borrowBook,
    returnBook,
    getMyBorrowed,
    getMyLent,
    getAllTransactions,
    getLendingStats
};
