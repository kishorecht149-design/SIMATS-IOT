const cloudinary = require('../config/cloudinary');

exports.uploadImage = async (file, folder) => {
    return cloudinary.uploader.upload(file, { folder });
};

exports.uploadPDF = async (file, folder) => {
    return cloudinary.uploader.upload(file, { folder, resource_type: 'raw' });
};

exports.deleteFile = async (publicId) => {
    return cloudinary.uploader.destroy(publicId);
};

exports.getOptimizedUrl = (publicId, options) => {
    return cloudinary.url(publicId, options);
};
