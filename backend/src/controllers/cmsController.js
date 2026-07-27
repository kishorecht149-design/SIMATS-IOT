const Model = require('../models/PageContent');
const factory = require('../utils/controllerFactory');
module.exports = factory.createCRUD(Model, 'cms');
