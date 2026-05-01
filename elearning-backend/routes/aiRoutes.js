// routes/aiRoutes.js
const express = require('express');
const router = express.Router();

const { askAITutor } = require('../controllers/aiController');
const { protect } = require('../middleware/authMiddleware');

// Protected route: Only logged-in users (students or instructors) can use the AI
router.post('/ask', protect, askAITutor);

module.exports = router;