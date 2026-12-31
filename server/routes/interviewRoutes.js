const express = require('express');
const protect = require('../middleware/authMiddleware');
const { getInterviews, updateInterview } = require('../controllers/interviewController');

const router = express.Router();
router.use(protect);
router.get('/', getInterviews);
router.put('/:id', updateInterview);

module.exports = router;
