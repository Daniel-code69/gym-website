const { body } = require('express-validator');
const mongoose = require('mongoose');

const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

const timeRegex = /^([01]\d|2[0-3]):([0-5]\d)$/;

const createClassValidation = [
  body('title')
    .trim()
    .notEmpty().withMessage('Class title is required')
    .isLength({ max: 100 }).withMessage('Title cannot exceed 100 characters'),
  body('trainer')
    .optional({ values: 'falsy' })
    .custom((value) => {
      if (value && !mongoose.Types.ObjectId.isValid(value)) {
        throw new Error('Invalid trainer ID');
      }
      return true;
    }),
  body('day')
    .trim()
    .notEmpty().withMessage('Day is required')
    .isIn(days).withMessage(`Day must be one of: ${days.join(', ')}`),
  body('startTime')
    .trim()
    .notEmpty().withMessage('Start time is required')
    .matches(timeRegex).withMessage('Start time must be in HH:MM format'),
  body('endTime')
    .trim()
    .notEmpty().withMessage('End time is required')
    .matches(timeRegex).withMessage('End time must be in HH:MM format'),
  body('capacity')
    .notEmpty().withMessage('Capacity is required')
    .isInt({ min: 1 }).withMessage('Capacity must be at least 1'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 500 }).withMessage('Description cannot exceed 500 characters'),
];

const updateClassValidation = [
  body('title')
    .optional()
    .trim()
    .isLength({ max: 100 }).withMessage('Title cannot exceed 100 characters'),
  body('trainer')
    .optional({ values: 'falsy' })
    .custom((value) => {
      if (value && !mongoose.Types.ObjectId.isValid(value)) {
        throw new Error('Invalid trainer ID');
      }
      return true;
    }),
  body('day')
    .optional()
    .trim()
    .isIn(days).withMessage(`Day must be one of: ${days.join(', ')}`),
  body('startTime')
    .optional()
    .trim()
    .matches(timeRegex).withMessage('Start time must be in HH:MM format'),
  body('endTime')
    .optional()
    .trim()
    .matches(timeRegex).withMessage('End time must be in HH:MM format'),
  body('capacity')
    .optional()
    .isInt({ min: 1 }).withMessage('Capacity must be at least 1'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 500 }).withMessage('Description cannot exceed 500 characters'),
];

module.exports = { createClassValidation, updateClassValidation };
