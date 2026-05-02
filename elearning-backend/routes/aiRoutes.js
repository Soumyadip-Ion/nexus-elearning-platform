const express = require('express');
const router = express.Router();
const Groq = require('groq-sdk');

// Initialize Groq with your NEW key from .env
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

router.post('/ask', async (req, res) => {
  const { prompt } = req.body;

  try {
    const completion = await groq.chat.completions.create({
      messages: [
        { 
          role: "system", 
          content: "You are a helpful AI Tutor for the Nexus E-Learning Platform. Provide clear, academic explanations for student doubts." 
        },
        { role: "user", content: prompt }
      ],
      model: "llama-3.3-70b-versatile",
    });

    res.json({ success: true, answer: completion.choices[0].message.content });
  } catch (error) {
    console.error("AI Route Error:", error);
    res.status(500).json({ success: false, message: "AI Tutor is temporarily offline." });
  }
});

module.exports = router;