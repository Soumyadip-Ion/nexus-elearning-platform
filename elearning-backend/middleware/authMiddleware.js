const jwt = require('jsonwebtoken');

// 1. The General "Bouncer" (Checks if the user is logged in)
exports.protect = (req, res, next) => {
    const authHeader = req.header('Authorization');

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ 
            success: false, 
            message: 'Access denied. No valid token provided.' 
        });
    }

    const token = authHeader.split(' ')[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; 
        return next(); 
    } catch (error) {
        return res.status(401).json({ 
            success: false, 
            message: 'Invalid or expired token.' 
        });
    }
};

// 2. The Instructor/Admin Bouncer (Allows BOTH roles to manage courses)
exports.instructor = (req, res, next) => {
    // Check if the role is either 'admin' OR 'instructor'
    if (req.user && (req.user.role === 'admin' || req.user.role === 'instructor')) {
        return next(); 
    } else {
        return res.status(403).json({ 
            success: false, 
            message: 'Access denied. Only instructors or admins can perform this action.' 
        });
    }
};

// Alias for admin just in case you used it elsewhere
exports.admin = exports.instructor;