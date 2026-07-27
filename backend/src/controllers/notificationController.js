const Model = require('../models/Notification');
const factory = require('../utils/controllerFactory');
module.exports = factory.createCRUD(Model, 'notification');
