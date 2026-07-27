const express = require('express');
const router = express.Router();
const ctrl = require('../../controllers/registrationController');
const { requireAuth } = require('../../middleware/auth');

router.post('/', ctrl.create);
router.get('/my', requireAuth, ctrl.getMy);
router.put('/:id/status', requireAuth, ctrl.updateStatus);

module.exports = router;
