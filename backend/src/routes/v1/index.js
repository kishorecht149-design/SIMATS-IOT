const express = require('express');
const router = express.Router();

router.use('/auth', require('./auth'));
router.use('/events', require('./events'));
router.use('/registrations', require('./registrations'));
router.use('/announcements', require('./announcements'));
router.use('/gallery', require('./gallery'));
router.use('/certificates', require('./certificates'));
router.use('/winners', require('./winners'));
router.use('/faqs', require('./faqs'));
router.use('/contact', require('./contact'));
router.use('/media', require('./media'));
router.use('/cms', require('./cms'));
router.use('/settings', require('./settings'));
router.use('/analytics', require('./analytics'));
router.use('/users', require('./users'));
router.use('/activity-logs', require('./activityLogs'));
router.use('/notifications', require('./notifications'));

module.exports = router;
