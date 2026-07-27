const Model = require('../models/User');
const factory = require('../utils/controllerFactory');
module.exports = factory.createCRUD(Model, 'user');
