const Model = require('../models/WebsiteSettings');
const factory = require('../utils/controllerFactory');
module.exports = factory.createCRUD(Model, 'settings');
