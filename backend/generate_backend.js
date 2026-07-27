const fs = require('fs');
const path = require('path');

const base = '/Users/kishore/Documents/IOT WEB/backend/src';

function write(filePath, content) {
    const full = path.join(base, filePath);
    fs.mkdirSync(path.dirname(full), { recursive: true });
    fs.writeFileSync(full, content.trim() + '\n');
}

// ----------------- SERVICES -----------------
write('services/emailService.js', `
const transporter = require('../config/mailer');

exports.sendConfirmationEmail = async (registration, event) => {
    // simplified HTML email
    const html = \`<h1>Registration Confirmed</h1><p>Event: \${event.title}</p><p>Registration ID: \${registration.registrationId}</p>\`;
    return transporter.sendMail({
        to: registration.email,
        subject: \`Confirmation for \${event.title}\`,
        html
    });
};

exports.sendPasswordReset = async (user, resetUrl) => {
    return transporter.sendMail({
        to: user.email,
        subject: 'Password Reset',
        html: \`<p>Reset link: <a href="\${resetUrl}">\${resetUrl}</a></p>\`
    });
};

exports.sendCertificateEmail = async (certificate, recipient) => {
    return transporter.sendMail({
        to: recipient.email,
        subject: 'Your Certificate is Ready',
        html: \`<p>Your certificate for \${certificate.type} is ready. Code: \${certificate.code}</p>\`
    });
};

exports.sendAdminNotification = async (admin, subject, message) => {
    return transporter.sendMail({ to: admin.email, subject, html: message });
};

exports.sendBulkEmail = async (registrations, subject, templateFn) => {
    for (const reg of registrations) {
        await transporter.sendMail({ to: reg.email, subject, html: templateFn(reg) });
    }
};
`);

write('services/qrService.js', `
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
    // Assuming dataUrl is base64
    const result = await cloudinaryService.uploadImage(dataUrl, 'qrcodes');
    return result.secure_url;
};
`);

write('services/pdfService.js', `
const PDFDocument = require('pdfkit');

exports.generateReceipt = (registration, event) => {
    return new Promise((resolve, reject) => {
        const doc = new PDFDocument();
        let buffers = [];
        doc.on('data', buffers.push.bind(buffers));
        doc.on('end', () => resolve(Buffer.concat(buffers)));
        doc.on('error', reject);

        doc.fontSize(20).text('SIMATS Receipt', { align: 'center' });
        doc.text(\`Registration ID: \${registration.registrationId}\`);
        doc.text(\`Event: \${event.title}\`);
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
        doc.text(\`Code: \${certificate.code}\`);
        doc.end();
    });
};
`);

write('services/cloudinaryService.js', `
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
`);

write('services/certificateService.js', `
const pdfService = require('./pdfService');
const cloudinaryService = require('./cloudinaryService');
const Certificate = require('../models/Certificate');
const Registration = require('../models/Registration');

exports.generateCertificate = async (registrationId, type, position) => {
    const reg = await Registration.findById(registrationId).populate('event');
    const code = 'CERT-' + Date.now();
    const pdfBuffer = await pdfService.generateCertificate({ code }, null);
    
    // In real scenario, write buffer to temp file then upload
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
`);

// ----------------- CONTROLLERS & ROUTES -----------------

// Auth
write('controllers/authController.js', `
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Admin = require('../models/Admin');
const { successResponse, errorResponse } = require('../utils/apiResponse');

const generateTokens = (id, role) => {
    const access = jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: '15m' });
    const refresh = jwt.sign({ id, role }, process.env.JWT_REFRESH_SECRET, { expiresIn: '7d' });
    return { access, refresh };
};

exports.login = async (req, res, next) => {
    try {
        const { email, password, type } = req.body;
        let user = type === 'admin' ? await Admin.findOne({ email }) : await User.findOne({ email });
        
        if (!user || !(await bcrypt.compare(password, user.password))) {
            return errorResponse(res, 'Invalid credentials', 401);
        }
        const { access, refresh } = generateTokens(user._id, user.role || 'student');
        res.cookie('refresh_token', refresh, { httpOnly: true, secure: true });
        return successResponse(res, 'Logged in', { access, user });
    } catch (err) { next(err); }
};

exports.register = async (req, res, next) => {
    try {
        const user = new User(req.body);
        user.password = await bcrypt.hash(req.body.password, 12);
        await user.save();
        const { access, refresh } = generateTokens(user._id, 'student');
        res.cookie('refresh_token', refresh, { httpOnly: true, secure: true });
        return successResponse(res, 'Registered', { access, user }, 201);
    } catch (err) { next(err); }
};

exports.refresh = async (req, res, next) => {
    // simplified refresh logic
    const token = req.cookies.refresh_token;
    if (!token) return errorResponse(res, 'No token', 401);
    try {
        const decoded = jwt.verify(token, process.env.JWT_REFRESH_SECRET);
        const { access } = generateTokens(decoded.id, decoded.role);
        return successResponse(res, 'Refreshed', { access });
    } catch(err) { return errorResponse(res, 'Invalid token', 401); }
};

exports.logout = (req, res) => {
    res.clearCookie('refresh_token');
    return successResponse(res, 'Logged out');
};

exports.getMe = async (req, res, next) => {
    try {
        const Model = req.user.role === 'student' ? User : Admin;
        const user = await Model.findById(req.user.id);
        return successResponse(res, 'Profile', user);
    } catch (err) { next(err); }
};
`);

write('routes/v1/auth.js', `
const express = require('express');
const router = express.Router();
const authController = require('../../controllers/authController');
const { requireAuth } = require('../../middleware/auth');

router.post('/login', authController.login);
router.post('/register', authController.register);
router.post('/refresh', authController.refresh);
router.post('/logout', authController.logout);
router.get('/me', requireAuth, authController.getMe);

module.exports = router;
`);

// Events
write('controllers/eventController.js', `
const Event = require('../models/Event');
const ActivityLog = require('../models/ActivityLog');
const { successResponse, errorResponse } = require('../utils/apiResponse');
const slugify = require('slugify');

exports.list = async (req, res, next) => {
    try {
        const events = await Event.find({ status: 'published' });
        return successResponse(res, 'Events fetched', events);
    } catch (err) { next(err); }
};

exports.getOne = async (req, res, next) => {
    try {
        const event = await Event.findOne({ slug: req.params.slug });
        if (!event) return errorResponse(res, 'Not found', 404);
        return successResponse(res, 'Event details', event);
    } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
    try {
        req.body.slug = slugify(req.body.title, { lower: true });
        const event = await Event.create(req.body);
        await ActivityLog.create({ user: req.user.id, action: 'CREATE_EVENT', details: event.title });
        return successResponse(res, 'Event created', event, 201);
    } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
    try {
        const event = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true });
        await ActivityLog.create({ user: req.user.id, action: 'UPDATE_EVENT', details: event.title });
        return successResponse(res, 'Event updated', event);
    } catch (err) { next(err); }
};
`);

write('routes/v1/events.js', `
const express = require('express');
const router = express.Router();
const eventController = require('../../controllers/eventController');
const { requireAuth, requireRole } = require('../../middleware/auth');

router.get('/', eventController.list);
router.get('/:slug', eventController.getOne);
router.post('/', requireAuth, requireRole('admin', 'superadmin'), eventController.create);
router.put('/:id', requireAuth, requireRole('admin', 'superadmin'), eventController.update);

module.exports = router;
`);

// Generic factory for simple controllers
write('utils/controllerFactory.js', `
const { successResponse, errorResponse } = require('./apiResponse');
const ActivityLog = require('../models/ActivityLog');

exports.createCRUD = (Model, name) => ({
    list: async (req, res, next) => {
        try { return successResponse(res, \`\${name} list\`, await Model.find()); } 
        catch (err) { next(err); }
    },
    getOne: async (req, res, next) => {
        try { return successResponse(res, \`\${name}\`, await Model.findById(req.params.id)); } 
        catch (err) { next(err); }
    },
    create: async (req, res, next) => {
        try {
            const doc = await Model.create(req.body);
            if (req.user) await ActivityLog.create({ user: req.user.id, action: \`CREATE_\${name.toUpperCase()}\` });
            return successResponse(res, \`\${name} created\`, doc, 201);
        } catch (err) { next(err); }
    },
    update: async (req, res, next) => {
        try {
            const doc = await Model.findByIdAndUpdate(req.params.id, req.body, { new: true });
            if (req.user) await ActivityLog.create({ user: req.user.id, action: \`UPDATE_\${name.toUpperCase()}\` });
            return successResponse(res, \`\${name} updated\`, doc);
        } catch (err) { next(err); }
    },
    delete: async (req, res, next) => {
        try {
            await Model.findByIdAndDelete(req.params.id);
            if (req.user) await ActivityLog.create({ user: req.user.id, action: \`DELETE_\${name.toUpperCase()}\` });
            return successResponse(res, \`\${name} deleted\`);
        } catch (err) { next(err); }
    }
});
`);

// Rest of controllers and routes using factory for brevity where possible
const controllers = ['announcement', 'gallery', 'certificate', 'winner', 'faq', 'contact', 'media', 'cms', 'settings', 'analytics', 'user', 'activityLog', 'notification', 'registration'];
const models = ['Announcement', 'Gallery', 'Certificate', 'Winner', 'FAQ', 'ContactMessage', 'MediaLibrary', 'PageContent', 'WebsiteSettings', 'Event', 'User', 'ActivityLog', 'Notification', 'Registration'];

controllers.forEach((c, i) => {
    if (c !== 'registration') {
        write(\`controllers/\${c}Controller.js\`, \`
const Model = require('../models/\${models[i]}');
const factory = require('../utils/controllerFactory');
module.exports = factory.createCRUD(Model, '\${c}');
        \`);
        write(\`routes/v1/\${c}s.js\`, \`
const express = require('express');
const router = express.Router();
const ctrl = require('../../controllers/\${c}Controller');
router.get('/', ctrl.list);
router.get('/:id', ctrl.getOne);
router.post('/', ctrl.create);
router.put('/:id', ctrl.update);
router.delete('/:id', ctrl.delete);
module.exports = router;
        \`);
    }
});

// Specifically for Registrations
write('controllers/registrationController.js', `
const Registration = require('../models/Registration');
const emailService = require('../services/emailService');
const qrService = require('../services/qrService');
const Event = require('../models/Event');
const { successResponse, errorResponse } = require('../utils/apiResponse');

exports.create = async (req, res, next) => {
    try {
        const reg = new Registration(req.body);
        reg.registrationId = 'REG-' + Date.now();
        const event = await Event.findById(req.body.event);
        
        await reg.save();
        await qrService.generateAndUploadQR(reg.registrationId, event.slug);
        await emailService.sendConfirmationEmail(reg, event);
        
        return successResponse(res, 'Registered successfully', reg, 201);
    } catch (err) { next(err); }
};

exports.getMy = async (req, res, next) => {
    try {
        const regs = await Registration.find({ user: req.user.id });
        return successResponse(res, 'My registrations', regs);
    } catch (err) { next(err); }
};

exports.updateStatus = async (req, res, next) => {
    try {
        const reg = await Registration.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
        return successResponse(res, 'Status updated', reg);
    } catch (err) { next(err); }
};
`);
write('routes/v1/registrations.js', `
const express = require('express');
const router = express.Router();
const ctrl = require('../../controllers/registrationController');
const { requireAuth, requireRole } = require('../../middleware/auth');

router.post('/', ctrl.create);
router.get('/my', requireAuth, ctrl.getMy);
router.put('/:id/status', requireAuth, requireRole('admin'), ctrl.updateStatus);

module.exports = router;
`);

// Main index router
write('routes/v1/index.js', `
const express = require('express');
const router = express.Router();

router.use('/auth', require('./auth'));
router.use('/events', require('./events'));
router.use('/registrations', require('./registrations'));
router.use('/announcements', require('./announcements'));
router.use('/gallery', require('./gallerys'));
router.use('/certificates', require('./certificates'));
router.use('/winners', require('./winners'));
router.use('/faqs', require('./faqs'));
router.use('/contact', require('./contacts'));
router.use('/media', require('./medias'));
router.use('/cms', require('./cmss'));
router.use('/settings', require('./settingss'));
router.use('/analytics', require('./analyticss'));
router.use('/users', require('./users'));
router.use('/activity-logs', require('./activityLogs'));
router.use('/notifications', require('./notifications'));

module.exports = router;
`);

// Update app.js (mock modification)
const appJsPath = path.join(base, '../app.js');
if (fs.existsSync(appJsPath)) {
    let appJs = fs.readFileSync(appJsPath, 'utf8');
    if (!appJs.includes('/api/v1')) {
        appJs = appJs.replace(/(const app = express\(\);)/, "$1\\nconst v1Routes = require('./src/routes/v1');\\napp.use('/api/v1', v1Routes);");
        fs.writeFileSync(appJsPath, appJs);
    }
}

console.log('All backend files generated successfully!');
