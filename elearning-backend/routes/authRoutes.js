// routes/authRoutes.js
const express = require('express');
const router = express.Router();
const { loginUser, registerUser } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware'); // Import the Bouncer!

// Public routes (Anyone can access)
router.post('/register', registerUser);
router.post('/login', loginUser);

// Protected route (Notice we put 'protect' in the middle!)
router.get('/profile', protect, (req, res) => {
    // If they make it past the 'protect' middleware, they get to see this:
    res.status(200).json({
        success: true,
        message: 'You have accessed a protected route!',
        user: req.user // This contains the ID and Role we saved in the token
    });
});
router.post('/register', registerUser);
module.exports = router;