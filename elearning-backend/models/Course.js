// models/Course.js
const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    
    // Feature: Instructor Module
    // This connects the course directly to the User who created it
    instructor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    // Feature: Video Streaming (AWS S3)
    // We will push AWS video URLs into this array later
    videos: [{
        title: String,
        videoUrl: String
    }],

    // Feature: Dashboard / Tracking
    // Keeps track of how many students bought it
    enrolledStudents: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }]

}, {
    timestamps: true 
});

module.exports = mongoose.model('Course', courseSchema);