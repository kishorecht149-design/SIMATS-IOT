const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const User = require('../models/User');
const { error } = require('../utils/apiResponse');

/**
 * Authenticate either Admin or User
 */
exports.protect = async (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  } else if (req.cookies && req.cookies.jwt) {
    token = req.cookies.jwt;
  }

  if (!token) {
    return error(res, 'Not authorized to access this route. No token provided.', null, 401);
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET);
    let user;

    if (decoded.role) { // It's an admin
      user = await Admin.findById(decoded.id);
    } else { // It's a regular user
      user = await User.findById(decoded.id);
    }

    if (!user) {
      return error(res, 'The user belonging to this token does no longer exist.', null, 401);
    }

    req.user = user;
    req.userType = decoded.role ? 'admin' : 'user';
    next();
  } catch (err) {
    return error(res, 'Not authorized to access this route. Invalid token.', null, 401);
  }
};
