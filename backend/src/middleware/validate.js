const { validationResult } = require('express-validator');
const { error } = require('../utils/apiResponse');

/**
 * Handle express-validator errors
 */
exports.validateRequest = (req, res, next) => {
  const errs = validationResult(req);
  if (!errs.isEmpty()) {
    const extractedErrors = [];
    errs.array().forEach(err => extractedErrors.push({ [err.path]: err.msg }));
    return error(res, 'Validation Error', extractedErrors, 400);
  }
  next();
};
