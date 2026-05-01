const express = require('express');
const router = express.Router();

// Imports
const { createCourse, getCourses, enrollInCourse, getEnrolledCourses, deleteCourse } = require('../controllers/courseController');
const { protect } = require('../middleware/authMiddleware'); 
const upload = require('../middleware/uploadMiddleware');

// Public route to get all courses
router.get('/', getCourses);

// Protected student routes (MUST GO BEFORE /:id routes)
router.get('/enrolled', protect, getEnrolledCourses);
router.get('/my-courses', protect, getEnrolledCourses);

// Protected instructor/action routes
router.post('/', protect, upload.single('thumbnail'), createCourse); // Perfect placement!
router.post('/:id/enroll', protect, enrollInCourse);
router.delete('/:id', protect, deleteCourse);

module.exports = router;