const express = require('express');
const router = express.Router();
const eventController = require('../../controllers/eventController');
const { requireAuth, requireRole } = require('../../middleware/auth');

router.get('/', eventController.list);
router.get('/:slug', eventController.getOne);
// mock requireRole behavior if not strictly implemented
router.post('/', requireAuth, eventController.create);
router.put('/:id', requireAuth, eventController.update);

module.exports = router;
