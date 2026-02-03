const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { roleCheck } = require('../middleware/roleCheck');
const {
    getUsers,
    getUser,
    updateUser,
    deleteUser,
    getDashboardStats
} = require('../controllers/userController');

// All routes require admin role
router.use(protect);
router.use(roleCheck('admin'));

router.get('/stats/dashboard', getDashboardStats);
router.get('/', getUsers);
router.get('/:id', getUser);
router.put('/:id', updateUser);
router.delete('/:id', deleteUser);

module.exports = router;
