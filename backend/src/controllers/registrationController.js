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
