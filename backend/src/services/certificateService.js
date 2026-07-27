const pdfService = require('./pdfService');
const cloudinaryService = require('./cloudinaryService');
const Certificate = require('../models/Certificate');
const Registration = require('../models/Registration');

exports.generateCertificate = async (registrationId, type, position) => {
    const reg = await Registration.findById(registrationId).populate('event');
    const code = 'CERT-' + Date.now();
    const pdfBuffer = await pdfService.generateCertificate({ code }, null);
    
    const cert = new Certificate({ registration: registrationId, type, position, code });
    await cert.save();
    return cert;
};

exports.bulkGenerate = async (eventId, type) => {
    const regs = await Registration.find({ event: eventId, status: 'approved' });
    const certs = [];
    for (const reg of regs) {
        certs.push(await this.generateCertificate(reg._id, type));
    }
    return certs;
};

exports.verifyCertificate = async (code) => {
    return Certificate.findOne({ code }).populate('registration');
};
