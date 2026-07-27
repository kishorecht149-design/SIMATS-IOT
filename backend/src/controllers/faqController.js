const Model = require('../models/FAQ');
const factory = require('../utils/controllerFactory');
module.exports = factory.createCRUD(Model, 'faq');
