const express = require('express');
const router = express.Router();
const { getStats, getRecentActivity } = require('../controllers/dashboardController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);
router.use(authorize('admin'));

router.get('/stats', getStats);
router.get('/recent-activity', getRecentActivity);

module.exports = router;
