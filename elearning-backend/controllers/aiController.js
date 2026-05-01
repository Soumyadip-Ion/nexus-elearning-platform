// controllers/aiController.js
const Groq = require('groq-sdk');

// Initialize Groq with your secret key
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

// @desc    Ask the AI Tutor a question
// @route   POST /api/ai/ask
exports.askAITutor = async (req, res) => {
    try {
        const { question } = req.body;

        if (!question) {
            return res.status(400).json({ 
                success: false, 
                message: 'Please provide a question for the tutor.' 
            });
        }

        // Send the question to the AI
        const chatCompletion = await groq.chat.completions.create({
            messages: [
                { 
                    role: 'system', 
                    content: 'You are an expert, helpful AI tutor for an e-learning platform. Give clear, concise, and educational answers.' 
                },
                { 
                    role: 'user', 
                    content: question 
                }
            ],
            model: 'llama-3.1-8b-instant', // A very fast, smart open-source model
        });

        // Send the AI's response back to the user
        res.status(200).json({
            success: true,
            answer: chatCompletion.choices[0].message.content
        });

    } catch (error) {
        console.error('AI Tutor Error: ', error);
        res.status(500).json({ 
            success: false, 
            message: 'The AI Tutor is currently resting. Please try again later.' 
        });
    }
};