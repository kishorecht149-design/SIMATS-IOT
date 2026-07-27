const Model = require('../models/Certificate');
const factory = require('../utils/controllerFactory');
module.exports = factory.createCRUD(Model, 'certificate');
