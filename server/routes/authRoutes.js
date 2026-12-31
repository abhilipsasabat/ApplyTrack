const express = require('express');
const protect = require('../middleware/authMiddleware');
const validateRequest = require('../middleware/validateRequest');
const { registerValidator, loginValidator } = require('../validators/authValidator');
const { register, login, logout, me } = require('../controllers/authController');

const router = express.Router();

router.post('/register', registerValidator, validateRequest, register);
router.post('/login', loginValidator, validateRequest, login);
router.post('/logout', logout);
router.get('/me', protect, me);

module.exports = router;
