const Model = require('../models/Winner');
const factory = require('../utils/controllerFactory');
module.exports = factory.createCRUD(Model, 'winner');
