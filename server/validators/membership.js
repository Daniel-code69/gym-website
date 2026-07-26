const { body } = require('express-validator');

const createMembershipValidation = [
  body('title')
    .trim()
    .notEmpty().withMessage('Plan title is required')
    .isLength({ max: 100 }).withMessage('Title cannot exceed 100 characters'),
  body('duration')
    .trim()
    .notEmpty().withMessage('Duration is required'),
  body('price')
    .notEmpty().withMessage('Price is required')
    .isFloat({ min: 0 }).withMessage('Price must be a non-negative number'),
  body('benefits')
    .optional()
    .isArray().withMessage('Benefits must be an array'),
  body('benefits.*')
    .optional()
    .isString().withMessage('Each benefit must be a string')
    .trim()
    .notEmpty().withMessage('Benefit cannot be empty'),
  body('featured')
    .optional()
    .isBoolean().withMessage('Featured must be a boolean'),
];

const updateMembershipValidation = [
  body('title')
    .optional()
    .trim()
    .isLength({ max: 100 }).withMessage('Title cannot exceed 100 characters'),
  body('duration')
    .optional()
    .trim(),
  body('price')
    .optional()
    .isFloat({ min: 0 }).withMessage('Price must be a non-negative number'),
  body('benefits')
    .optional()
    .isArray().withMessage('Benefits must be an array'),
  body('benefits.*')
    .optional()
    .isString().withMessage('Each benefit must be a string'),
  body('featured')
    .optional()
    .isBoolean().withMessage('Featured must be a boolean'),
];

module.exports = { createMembershipValidation, updateMembershipValidation };
