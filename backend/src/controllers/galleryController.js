const Model = require('../models/Gallery');
const factory = require('../utils/controllerFactory');
module.exports = factory.createCRUD(Model, 'gallery');
