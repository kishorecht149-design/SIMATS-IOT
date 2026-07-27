const { error } = require('../utils/apiResponse');

/**
 * Role authorization middleware
 * @param  {...String} roles Permitted roles
 */
exports.authorize = (...roles) => {
  return (req, res, next) => {
    if (req.userType !== 'admin') {
      return error(res, 'User role is not authorized to access this route.', null, 403);
    }
    
    if (!roles.includes(req.user.role)) {
      return error(res, \`User role '\${req.user.role}' is not authorized to access this route.\`, null, 403);
    }
    next();
  };
};
