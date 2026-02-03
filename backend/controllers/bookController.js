const Book = require('../models/Book');
const cloudinary = require('../config/cloudinary');
const { logActivity } = require('../utils/activityLogger');

// @desc    Get all books
// @route   GET /api/books
// @access  Public
const getBooks = async (req, res, next) => {
    try {
        const {
            search,
            genre,
            status,
            owner,
            page = 1,
            limit = 12
        } = req.query;

        const query = {};

        // Search by title, author, or description
        if (search) {
            query.$or = [
                { title: { $regex: search, $options: 'i' } },
                { author: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } }
            ];
        }

        // Filter by genre
        if (genre && genre !== 'All') {
            query.genre = genre;
        }

        // Filter by status
        if (status && status !== 'all') {
            query.status = status;
        }

        // Filter by owner
        if (owner) {
            query.owner = owner;
        }

        const total = await Book.countDocuments(query);
        const books = await Book.find(query)
            .populate('owner', 'name email avatar')
            .populate('currentBorrower', 'name email')
            .sort({ createdAt: -1 })
            .limit(parseInt(limit))
            .skip((parseInt(page) - 1) * parseInt(limit));

        res.json({
            books,
            page: parseInt(page),
            pages: Math.ceil(total / limit),
            total
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get single book
// @route   GET /api/books/:id
// @access  Public
const getBook = async (req, res, next) => {
    try {
        const book = await Book.findById(req.params.id)
            .populate('owner', 'name email avatar')
            .populate('currentBorrower', 'name email avatar');

        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        }

        res.json(book);
    } catch (error) {
        next(error);
    }
};

// @desc    Create book
// @route   POST /api/books
// @access  Private
const createBook = async (req, res, next) => {
    try {
        const { title, author, genre, description, isbn } = req.body;

        const bookData = {
            title,
            author,
            genre,
            description,
            isbn,
            owner: req.user._id
        };

        // Handle file uploads
        if (req.files) {
            if (req.files.coverImage) {
                bookData.coverImage = req.files.coverImage[0].path;
                bookData.coverImagePublicId = req.files.coverImage[0].filename;
            }
            if (req.files.bookFile) {
                bookData.fileUrl = req.files.bookFile[0].path;
                bookData.filePublicId = req.files.bookFile[0].filename;
            }
        }

        const book = await Book.create(bookData);
        await book.populate('owner', 'name email avatar');

        // Log activity
        await logActivity(
            req.user._id,
            'BOOK_ADDED',
            `Added new book: ${book.title}`,
            book._id
        );

        res.status(201).json(book);
    } catch (error) {
        next(error);
    }
};

// @desc    Update book
// @route   PUT /api/books/:id
// @access  Private (owner only)
const updateBook = async (req, res, next) => {
    try {
        let book = await Book.findById(req.params.id);

        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        }

        // Check ownership
        if (book.owner.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Not authorized to update this book' });
        }

        const { title, author, genre, description, isbn, status } = req.body;

        // Handle file uploads
        if (req.files) {
            // Handle cover image
            if (req.files.coverImage) {
                // Delete old image from Cloudinary
                if (book.coverImagePublicId) {
                    await cloudinary.uploader.destroy(book.coverImagePublicId);
                }
                req.body.coverImage = req.files.coverImage[0].path;
                req.body.coverImagePublicId = req.files.coverImage[0].filename;
            }

            // Handle book file
            if (req.files.bookFile) {
                // Delete old book file from Cloudinary is handled by resource_type: 'raw' or 'auto' usually requiring specifying type
                if (book.filePublicId) {
                    await cloudinary.uploader.destroy(book.filePublicId, { resource_type: 'raw' });
                    // Note: destroy might need resource_type specified if it was auto-detected as raw/video/image
                    // Attempting standard destroy, if it fails typically it's because of resource_type mismatch.
                    // For safety with 'auto' uploads, we might need to try/catch or know the type.
                    // However, standard image destroy works for images. For raw files (some PDF/ePub might be raw), we might need it.
                    // Let's try general destroy first, or specifically 'raw' for non-images if we can infer.
                }
                req.body.fileUrl = req.files.bookFile[0].path;
                req.body.filePublicId = req.files.bookFile[0].filename;
            }
        }

        book = await Book.findByIdAndUpdate(
            req.params.id,
            { title, author, genre, description, isbn, status, ...req.body },
            { new: true, runValidators: true }
        ).populate('owner', 'name email avatar');

        // Log activity
        await logActivity(
            req.user._id,
            'BOOK_UPDATED',
            `Updated book: ${book.title}`,
            book._id
        );

        res.json(book);
    } catch (error) {
        next(error);
    }
};

// @desc    Delete book
// @route   DELETE /api/books/:id
// @access  Private (owner or admin)
const deleteBook = async (req, res, next) => {
    try {
        const book = await Book.findById(req.params.id);

        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        }

        // Check ownership
        if (book.owner.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Not authorized to delete this book' });
        }

        // Check if book is currently lent
        if (book.status === 'lent') {
            return res.status(400).json({ message: 'Cannot delete a book that is currently lent' });
        }

        // Delete cover image from Cloudinary
        if (book.coverImagePublicId) {
            await cloudinary.uploader.destroy(book.coverImagePublicId);
        }

        // Delete book file from Cloudinary
        if (book.filePublicId) {
            // Try destroying as raw first since PDFs/ePubs might be stored as raw
            await cloudinary.uploader.destroy(book.filePublicId, { resource_type: 'raw' });
            // Also try without resource_type just in case it was stored as image (e.g. single page PDF)
            await cloudinary.uploader.destroy(book.filePublicId);
        }

        const bookTitle = book.title;
        await book.deleteOne();

        // Log activity
        await logActivity(
            req.user._id,
            'BOOK_DELETED',
            `Deleted book: ${bookTitle}`
        );

        res.json({ message: 'Book removed' });
    } catch (error) {
        next(error);
    }
};

// @desc    Get user's books
// @route   GET /api/books/my-books
// @access  Private
const getMyBooks = async (req, res, next) => {
    try {
        const books = await Book.find({ owner: req.user._id })
            .populate('currentBorrower', 'name email')
            .sort({ createdAt: -1 });

        res.json(books);
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getBooks,
    getBook,
    createBook,
    updateBook,
    deleteBook,
    getMyBooks
};
