// routes/adminRoutes.js
const express = require('express');
const router = express.Router();
const { getAllUsers } = require('../controllers/adminController');
const { protect, admin } = require('../middleware/authMiddleware');

// Uncomment this, making sure the order is: protect, THEN admin
router.get('/users', protect, admin, getAllUsers);

module.exports = router;