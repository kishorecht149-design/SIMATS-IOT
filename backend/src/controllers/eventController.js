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
