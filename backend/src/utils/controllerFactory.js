const { successResponse, errorResponse } = require('./apiResponse');
const ActivityLog = require('../models/ActivityLog');

exports.createCRUD = (Model, name) => ({
    list: async (req, res, next) => {
        try { return successResponse(res, `${name} list`, await Model.find()); } 
        catch (err) { next(err); }
    },
    getOne: async (req, res, next) => {
        try { return successResponse(res, `${name}`, await Model.findById(req.params.id)); } 
        catch (err) { next(err); }
    },
    create: async (req, res, next) => {
        try {
            const doc = await Model.create(req.body);
            if (req.user) await ActivityLog.create({ user: req.user.id, action: `CREATE_${name.toUpperCase()}` });
            return successResponse(res, `${name} created`, doc, 201);
        } catch (err) { next(err); }
    },
    update: async (req, res, next) => {
        try {
            const doc = await Model.findByIdAndUpdate(req.params.id, req.body, { new: true });
            if (req.user) await ActivityLog.create({ user: req.user.id, action: `UPDATE_${name.toUpperCase()}` });
            return successResponse(res, `${name} updated`, doc);
        } catch (err) { next(err); }
    },
    delete: async (req, res, next) => {
        try {
            await Model.findByIdAndDelete(req.params.id);
            if (req.user) await ActivityLog.create({ user: req.user.id, action: `DELETE_${name.toUpperCase()}` });
            return successResponse(res, `${name} deleted`);
        } catch (err) { next(err); }
    }
});
