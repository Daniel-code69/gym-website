const { body } = require('express-validator');

const updateProfileValidation = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 }).withMessage('Name must be 2-50 characters'),
  body('phone')
    .optional({ values: 'falsy' })
    .trim()
    .matches(/^[\d\s+\-()]{7,20}$/).withMessage('Please provide a valid phone number'),
  body('gender')
    .optional({ values: 'falsy' })
    .trim()
    .isIn(['male', 'female', 'other', '']).withMessage('Invalid gender'),
  body('age')
    .optional({ values: 'falsy' })
    .isInt({ min: 1, max: 150 }).withMessage('Age must be between 1 and 150'),
];

module.exports = { updateProfileValidation };
