// routes/uploadRoutes.js
const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { protect } = require('../middleware/authMiddleware');

// 1. Configure where and how the files are saved
const storage = multer.diskStorage({
    destination(req, file, cb) {
        cb(null, 'uploads/'); // Saves files into a new 'uploads' folder
    },
    filename(req, file, cb) {
        // Renames the file to be unique: "video-162334.mp4"
        cb(null, `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`);
    }
});

// 2. Filter to only accept certain file types (e.g., MP4)
function checkFileType(file, cb) {
    const filetypes = /mp4|mkv|avi/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = filetypes.test(file.mimetype);

    if (extname && mimetype) {
        return cb(null, true);
    } else {
        cb('Error: Videos Only!');
    }
}

// 3. Initialize Multer
const upload = multer({
    storage,
    fileFilter: function (req, file, cb) {
        checkFileType(file, cb);
    }
});

// @desc    Upload a video file
// @route   POST /api/upload
// Notice we use protect (only logged in users) AND upload.single('video')
router.post('/', protect, upload.single('video'), (req, res) => {
    try {
        res.status(200).json({
            success: true,
            message: 'Video uploaded successfully!',
            filePath: `/${req.file.path}` // We return the path so the frontend can play it later
        });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error during upload.' });
    }
});

module.exports = router;