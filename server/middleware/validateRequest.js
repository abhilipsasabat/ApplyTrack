const { validationResult } = require('express-validator');

const validateRequest = (req, res, next) => {
  const result = validationResult(req);
  if (result.isEmpty()) return next();

  return res.status(400).json({
    success: false,
    message: result.array()[0].msg,
    errors: result.array(),
  });
};

module.exports = validateRequest;
