const multer = require('multer');
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const cloudinary = require('../config/cloudinary');

const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: async (req, file) => {
        // Return params object with resource_type: 'auto' for non-image files
        return {
            folder: 'digital-library/books',
            resource_type: 'auto',
            allowed_formats: ['jpg', 'jpeg', 'png', 'webp', 'pdf', 'epub'],
        };
    },
});

const upload = multer({
    storage: storage,
    limits: {
        fileSize: 10 * 1024 * 1024 // 10MB max
    },
    fileFilter: (req, file, cb) => {
        if (
            file.mimetype.startsWith('image/') ||
            file.mimetype === 'application/pdf' ||
            file.mimetype === 'application/epub+zip'
        ) {
            cb(null, true);
        } else {
            cb(new Error('Invalid file type. Only images, PDFs and ePubs are allowed'), false);
        }
    }
});

module.exports = upload;
