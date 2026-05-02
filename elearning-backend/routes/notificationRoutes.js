const express = require('express');
const router = express.Router();

// Mock notifications - In a real app, these would come from MongoDB
router.get('/', (req, res) => {
  res.json([
    { id: 1, message: "Welcome to Nexus! Start your first course today.", type: "info" },
    { id: 2, message: "New AI Tutor update: Now using Llama 3.3!", type: "update" },
    { id: 3, message: "Flash Sale: 50% off on Machine Learning Bootcamp.", type: "promo" }
  ]);
});

module.exports = router;