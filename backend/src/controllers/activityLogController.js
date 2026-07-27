const Model = require('../models/ActivityLog');
const factory = require('../utils/controllerFactory');
module.exports = factory.createCRUD(Model, 'activityLog');
