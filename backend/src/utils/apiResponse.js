/**
 * Success response
 * @param {Object} res Response object
 * @param {String} message Success message
 * @param {Object} data Data payload
 * @param {Number} statusCode HTTP status code
 */
exports.success = (res, message, data = null, statusCode = 200) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data
  });
};

/**
 * Error response
 * @param {Object} res Response object
 * @param {String} message Error message
 * @param {Array|Object} errors Validation errors or additional details
 * @param {Number} statusCode HTTP status code
 */
exports.error = (res, message, errors = null, statusCode = 500) => {
  const response = {
    success: false,
    message
  };
  if (errors) response.errors = errors;
  return res.status(statusCode).json(response);
};

/**
 * Paginated response
 * @param {Object} res Response object
 * @param {String} message Success message
 * @param {Object} data Data array
 * @param {Object} pagination Pagination details
 * @param {Number} statusCode HTTP status code
 */
exports.paginated = (res, message, data, pagination, statusCode = 200) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
    pagination
  });
};
