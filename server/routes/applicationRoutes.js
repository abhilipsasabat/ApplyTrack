const express = require('express');
const protect = require('../middleware/authMiddleware');
const validateRequest = require('../middleware/validateRequest');
const { applicationValidator, updateApplicationValidator, queryValidator } = require('../validators/applicationValidator');
const {
  listApplications,
  getApplication,
  createApplication,
  updateApplication,
  deleteApplication,
} = require('../controllers/applicationController');

const router = express.Router();

router.use(protect);
router.get('/', queryValidator, validateRequest, listApplications);
router.post('/', applicationValidator, validateRequest, createApplication);
router.get('/:id', getApplication);
router.put('/:id', updateApplicationValidator, validateRequest, updateApplication);
router.delete('/:id', deleteApplication);

module.exports = router;
