const express = require('express');
const protect = require('../middleware/authMiddleware');
const { getStats, getMonthlyActivity, getRecentApplications } = require('../controllers/dashboardController');

const router = express.Router();
router.use(protect);
router.get('/stats', getStats);
router.get('/monthly-activity', getMonthlyActivity);
router.get('/recent-applications', getRecentApplications);

module.exports = router;
