const multer = require('multer');
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const cloudinary = require('../config/cloudinary');

// Storage for images
const imageStorage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'simats_iot/images',
    allowed_formats: ['jpg', 'jpeg', 'png', 'webp'],
  },
});

// Storage for documents/pdfs
const documentStorage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'simats_iot/documents',
    allowed_formats: ['pdf', 'doc', 'docx'],
    resource_type: 'raw' // Required for non-image files in Cloudinary
  },
});

const uploadImage = multer({
  storage: imageStorage,
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
});

const uploadDocument = multer({
  storage: documentStorage,
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

module.exports = {
  uploadImage,
  uploadDocument
};
