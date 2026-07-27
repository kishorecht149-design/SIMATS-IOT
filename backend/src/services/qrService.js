const QRCode = require('qrcode');
const cloudinaryService = require('./cloudinaryService');

exports.generateQRCode = async (data) => {
    return QRCode.toDataURL(JSON.stringify(data));
};

exports.generateQRCodeFile = async (data, filePath) => {
    return QRCode.toFile(filePath, JSON.stringify(data));
};

exports.generateAndUploadQR = async (registrationId, eventSlug) => {
    const dataUrl = await this.generateQRCode({ registrationId, eventSlug });
    const result = await cloudinaryService.uploadImage(dataUrl, 'qrcodes');
    return result.secure_url;
};
