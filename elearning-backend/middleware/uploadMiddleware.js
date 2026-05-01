// middleware/uploadMiddleware.js
const multer = require('multer');
const path = require('path');

// Configure how files are stored
const storage = multer.diskStorage({
  // Specify destination folder (it will create the 'uploads' folder if it doesn't exist)
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  // Ensure every file gets a unique name using timestamp + original name
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    // e.g., creates something like: 1684532100-thumbnail-python.jpg
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

// Configure file filtering (optional but highly recommended for security)
const fileFilter = (req, file, cb) => {
  if (file.mimetype === 'image/jpeg' || file.mimetype === 'image/png' || file.mimetype === 'image/webp') {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type! Only JPEG, PNG, and WebP are allowed.'), false);
  }
};

const upload = multer({ 
  storage: storage, 
  fileFilter: fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
});

module.exports = upload;