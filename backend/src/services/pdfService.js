const PDFDocument = require('pdfkit');

exports.generateReceipt = (registration, event) => {
    return new Promise((resolve, reject) => {
        const doc = new PDFDocument();
        let buffers = [];
        doc.on('data', buffers.push.bind(buffers));
        doc.on('end', () => resolve(Buffer.concat(buffers)));
        doc.on('error', reject);

        doc.fontSize(20).text('SIMATS Receipt', { align: 'center' });
        doc.text(`Registration ID: ${registration.registrationId}`);
        doc.text(`Event: ${event.title}`);
        doc.end();
    });
};

exports.generateCertificate = (certificate, template) => {
    return new Promise((resolve, reject) => {
        const doc = new PDFDocument({ layout: 'landscape' });
        let buffers = [];
        doc.on('data', buffers.push.bind(buffers));
        doc.on('end', () => resolve(Buffer.concat(buffers)));
        
        doc.fontSize(30).text('Certificate of Participation', { align: 'center' });
        doc.text(`Code: ${certificate.code}`);
        doc.end();
    });
};
