// controllers/courseController.js
const Course = require('../models/Course');
const User = require('../models/User');

// @desc    Create a new course
// @route   POST /api/courses
exports.createCourse = async (req, res) => {
    try {
        // ROLE CHECK: Is the logged-in user an instructor?
        if (req.user.role !== 'instructor' && req.user.role !== 'admin') {
            return res.status(403).json({
                success: false,
                message: 'Access denied. Only instructors can create courses.'
            });
        }

        const { title, description, price, category } = req.body;

        // Create the course and attach the instructor's ID automatically
        const course = new Course({
            title,
            description,
            price,
            category,
            instructor: req.user.id // We get this from our 'protect' middleware!
        });

        await course.save();

        res.status(201).json({
            success: true,
            message: 'Course created successfully!',
            course
        });

    } catch (error) {
        console.error('Course Creation Error: ', error);
        res.status(500).json({ success: false, message: 'Server error while creating course.' });
    }
};

// @desc    Get all courses
// @route   GET /api/courses
exports.getCourses = async (req, res) => {
    try {
        // .populate() is magic! It replaces the instructor's ID string with their actual name and email
        const courses = await Course.find().populate('instructor', 'name email');
        
        res.status(200).json({
            success: true,
            count: courses.length,
            courses
        });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error fetching courses.' });
    }
};

// @desc    Enroll a student in a course
// @route   POST /api/courses/:id/enroll
exports.enrollInCourse = async (req, res) => {
    try {
        // 1. Only let students enroll
        if (req.user.role !== 'student') {
            return res.status(403).json({ 
                success: false, 
                message: 'Only students can enroll in courses.' 
            });
        }

        // 2. Find the course they want to join
        const course = await Course.findById(req.params.id);
        if (!course) {
            return res.status(404).json({ success: false, message: 'Course not found.' });
        }

        // 3. Check if they are already enrolled
        if (course.enrolledStudents.includes(req.user.id)) {
            return res.status(400).json({ success: false, message: 'You are already enrolled.' });
        }

        // 4. Add the student to the course and save
        course.enrolledStudents.push(req.user.id);
        await course.save();

        res.status(200).json({
            success: true,
            message: 'Successfully enrolled!',
            course
        });

    } catch (error) {
        console.error('Enrollment Error: ', error);
        res.status(500).json({ success: false, message: 'Server error during enrollment.' });
    }
};

// @desc    Get courses the logged-in user is enrolled in
// @route   GET /api/courses/enrolled
exports.getEnrolledCourses = async (req, res) => {
    try {
        // Find all courses where this student's ID is inside the enrolledStudents array
        const courses = await Course.find({ enrolledStudents: req.user.id })
            .populate('instructor', 'name'); // Gets the instructor's name so the student can see who teaches it

        res.status(200).json({
            success: true,
            count: courses.length,
            courses
        });
    } catch (error) {
        console.error('Fetch Enrolled Error: ', error);
        res.status(500).json({ success: false, message: 'Server error fetching your courses.' });
    }
};
// POST /api/courses/:id/enroll
exports.enrollInCourse = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        const courseId = req.params.id;

        // Check if they are already enrolled
        if (user.enrolledCourses.includes(courseId)) {
            return res.status(400).json({ message: 'You are already enrolled in this course!' });
        }

        // Add the course to their account
        user.enrolledCourses.push(courseId);
        await user.save();

        return res.status(200).json({ message: 'Successfully enrolled!' });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Server error during enrollment.' });
    }
};
// GET /api/courses/my-courses
exports.getEnrolledCourses = async (req, res) => {
    try {
        // Find the logged-in user and 'populate' the course details
        const user = await User.findById(req.user.id).populate('enrolledCourses');
        
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Send back the array of fully populated courses
        return res.status(200).json({ enrolledCourses: user.enrolledCourses });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Server error fetching enrolled courses.' });
    }
};
// @desc    Delete a course
// @route   DELETE /api/courses/:id
exports.deleteCourse = async (req, res) => {
    try {
        // Find the course by the ID passed in the URL and delete it
        const courseId = req.params.id;
        
        // Ensure you have imported your Course model at the top!
        const Course = require('../models/Course'); // Just in case it's not imported globally
        
        const deletedCourse = await Course.findByIdAndDelete(courseId);

        if (!deletedCourse) {
            return res.status(404).json({ message: 'Course not found.' });
        }

        res.status(200).json({ message: 'Course deleted successfully!' });
    } catch (error) {
        console.error('Delete Course Error:', error);
        res.status(500).json({ message: 'Server error while deleting course.' });
    }
};