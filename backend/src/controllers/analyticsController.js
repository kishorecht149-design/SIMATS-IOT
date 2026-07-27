const Model = require('../models/Event');
const factory = require('../utils/controllerFactory');
module.exports = factory.createCRUD(Model, 'analytics');
