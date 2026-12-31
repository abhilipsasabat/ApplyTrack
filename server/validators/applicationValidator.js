const { body, query } = require('express-validator');

const applicationValidator = [
  body('companyName').trim().notEmpty().withMessage('Company name is required'),
  body('jobRole').trim().notEmpty().withMessage('Job role is required'),
  body('jobType').optional().isIn(['Internship', 'Full-time', 'Part-time']).withMessage('Invalid job type'),
  body('workMode').optional().isIn(['Remote', 'Hybrid', 'On-site']).withMessage('Invalid work mode'),
  body('status').optional().isIn(['Applied', 'Shortlisted', 'Interview Scheduled', 'Selected', 'Rejected', 'Withdrawn']).withMessage('Invalid application status'),
  body('applicationDate').optional({ values: 'falsy' }).isISO8601().withMessage('Invalid application date'),
  body('deadline').optional({ values: 'falsy' }).isISO8601().withMessage('Invalid application deadline'),
  body('interviewDate').optional({ values: 'falsy' }).isISO8601().withMessage('Invalid interview date'),
];

const queryValidator = [
  query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive number'),
  query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),
];

const updateApplicationValidator = [
  body('companyName').optional().trim().notEmpty().withMessage('Company name is required'),
  body('jobRole').optional().trim().notEmpty().withMessage('Job role is required'),
  body('jobType').optional().isIn(['Internship', 'Full-time', 'Part-time']).withMessage('Invalid job type'),
  body('workMode').optional().isIn(['Remote', 'Hybrid', 'On-site']).withMessage('Invalid work mode'),
  body('status').optional().isIn(['Applied', 'Shortlisted', 'Interview Scheduled', 'Selected', 'Rejected', 'Withdrawn']).withMessage('Invalid application status'),
  body('applicationDate').optional({ values: 'falsy' }).isISO8601().withMessage('Invalid application date'),
  body('deadline').optional({ values: 'falsy' }).isISO8601().withMessage('Invalid application deadline'),
  body('interviewDate').optional({ values: 'falsy' }).isISO8601().withMessage('Invalid interview date'),
];

module.exports = { applicationValidator, updateApplicationValidator, queryValidator };
