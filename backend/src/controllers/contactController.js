const Model = require('../models/ContactMessage');
const factory = require('../utils/controllerFactory');
module.exports = factory.createCRUD(Model, 'contact');
