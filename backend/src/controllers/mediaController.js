const Model = require('../models/MediaLibrary');
const factory = require('../utils/controllerFactory');
module.exports = factory.createCRUD(Model, 'media');
