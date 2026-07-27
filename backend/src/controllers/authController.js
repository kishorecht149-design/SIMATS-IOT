const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Admin = require('../models/Admin');
const { successResponse, errorResponse } = require('../utils/apiResponse');

const generateTokens = (id, role) => {
    const access = jwt.sign({ id, role }, process.env.JWT_SECRET || 'secret', { expiresIn: '15m' });
    const refresh = jwt.sign({ id, role }, process.env.JWT_REFRESH_SECRET || 'rsecret', { expiresIn: '7d' });
    return { access, refresh };
};

exports.login = async (req, res, next) => {
    try {
        const { email, password, type } = req.body;
        let user = type === 'admin' ? await Admin.findOne({ email }) : await User.findOne({ email });
        
        if (!user || !(await bcrypt.compare(password, user.password))) {
            return errorResponse(res, 'Invalid credentials', 401);
        }
        const { access, refresh } = generateTokens(user._id, user.role || 'student');
        res.cookie('refresh_token', refresh, { httpOnly: true, secure: true });
        return successResponse(res, 'Logged in', { access, user });
    } catch (err) { next(err); }
};

exports.register = async (req, res, next) => {
    try {
        const user = new User(req.body);
        user.password = await bcrypt.hash(req.body.password, 12);
        await user.save();
        const { access, refresh } = generateTokens(user._id, 'student');
        res.cookie('refresh_token', refresh, { httpOnly: true, secure: true });
        return successResponse(res, 'Registered', { access, user }, 201);
    } catch (err) { next(err); }
};

exports.refresh = async (req, res, next) => {
    const token = req.cookies.refresh_token;
    if (!token) return errorResponse(res, 'No token', 401);
    try {
        const decoded = jwt.verify(token, process.env.JWT_REFRESH_SECRET || 'rsecret');
        const { access } = generateTokens(decoded.id, decoded.role);
        return successResponse(res, 'Refreshed', { access });
    } catch(err) { return errorResponse(res, 'Invalid token', 401); }
};

exports.logout = (req, res) => {
    res.clearCookie('refresh_token');
    return successResponse(res, 'Logged out');
};

exports.getMe = async (req, res, next) => {
    try {
        const Model = req.user.role === 'student' ? User : Admin;
        const user = await Model.findById(req.user.id);
        return successResponse(res, 'Profile', user);
    } catch (err) { next(err); }
};
