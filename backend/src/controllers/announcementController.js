const Model = require('../models/Announcement');
const factory = require('../utils/controllerFactory');
module.exports = factory.createCRUD(Model, 'announcement');
