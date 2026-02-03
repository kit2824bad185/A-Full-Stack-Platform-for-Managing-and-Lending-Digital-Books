const User = require('../models/User');
const Book = require('../models/Book');
const Transaction = require('../models/Transaction');

// @desc    Get all users
// @route   GET /api/users
// @access  Private/Admin
const getUsers = async (req, res, next) => {
    try {
        const { page = 1, limit = 20, search } = req.query;
        const query = {};

        if (search) {
            query.$or = [
                { name: { $regex: search, $options: 'i' } },
                { email: { $regex: search, $options: 'i' } }
            ];
        }

        const total = await User.countDocuments(query);
        const users = await User.find(query)
            .select('-password')
            .sort({ createdAt: -1 })
            .limit(parseInt(limit))
            .skip((parseInt(page) - 1) * parseInt(limit));

        res.json({
            users,
            page: parseInt(page),
            pages: Math.ceil(total / limit),
            total
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get single user
// @route   GET /api/users/:id
// @access  Private/Admin
const getUser = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id).select('-password');

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Get user's book count
        const bookCount = await Book.countDocuments({ owner: user._id });

        // Get lending stats
        const borrowedCount = await Transaction.countDocuments({ borrower: user._id });
        const lentCount = await Transaction.countDocuments({ lender: user._id });

        res.json({
            ...user.toObject(),
            stats: {
                books: bookCount,
                borrowed: borrowedCount,
                lent: lentCount
            }
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Update user
// @route   PUT /api/users/:id
// @access  Private/Admin
const updateUser = async (req, res, next) => {
    try {
        const { name, email, role } = req.body;

        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        user.name = name || user.name;
        user.email = email || user.email;
        user.role = role || user.role;

        const updatedUser = await user.save();

        res.json({
            _id: updatedUser._id,
            name: updatedUser.name,
            email: updatedUser.email,
            role: updatedUser.role,
            avatar: updatedUser.avatar
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Delete user
// @route   DELETE /api/users/:id
// @access  Private/Admin
const deleteUser = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Prevent deleting yourself
        if (user._id.toString() === req.user._id.toString()) {
            return res.status(400).json({ message: 'Cannot delete your own account' });
        }

        // Check for active lending
        const activeTransactions = await Transaction.countDocuments({
            $or: [
                { lender: user._id, status: 'active' },
                { borrower: user._id, status: 'active' }
            ]
        });

        if (activeTransactions > 0) {
            return res.status(400).json({
                message: 'Cannot delete user with active lending transactions'
            });
        }

        await user.deleteOne();

        res.json({ message: 'User removed' });
    } catch (error) {
        next(error);
    }
};

// @desc    Get dashboard stats (admin)
// @route   GET /api/users/stats/dashboard
// @access  Private/Admin
const getDashboardStats = async (req, res, next) => {
    try {
        const [
            totalUsers,
            totalBooks,
            totalTransactions,
            activeTransactions,
            availableBooks
        ] = await Promise.all([
            User.countDocuments(),
            Book.countDocuments(),
            Transaction.countDocuments(),
            Transaction.countDocuments({ status: 'active' }),
            Book.countDocuments({ status: 'available' })
        ]);

        // Recent activity
        const recentTransactions = await Transaction.find()
            .populate('book', 'title')
            .populate('borrower', 'name')
            .sort({ borrowDate: -1 })
            .limit(5);

        res.json({
            stats: {
                totalUsers,
                totalBooks,
                totalTransactions,
                activeTransactions,
                availableBooks
            },
            recentActivity: recentTransactions
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getUsers,
    getUser,
    updateUser,
    deleteUser,
    getDashboardStats
};
