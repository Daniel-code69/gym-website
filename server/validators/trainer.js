const { body } = require('express-validator');
const mongoose = require('mongoose');

const createTrainerValidation = [
  body('name')
    .trim()
    .notEmpty().withMessage('Trainer name is required')
    .isLength({ max: 100 }).withMessage('Name cannot exceed 100 characters'),
  body('specialization')
    .trim()
    .notEmpty().withMessage('Specialization is required')
    .isLength({ max: 200 }).withMessage('Specialization cannot exceed 200 characters'),
  body('experience')
    .notEmpty().withMessage('Experience is required')
    .isInt({ min: 0 }).withMessage('Experience must be a non-negative number'),
  body('description')
    .trim()
    .notEmpty().withMessage('Description is required')
    .isLength({ max: 2000 }).withMessage('Description cannot exceed 2000 characters'),
  body('socialLinks.facebook')
    .optional({ values: 'falsy' })
    .isURL().withMessage('Invalid Facebook URL'),
  body('socialLinks.twitter')
    .optional({ values: 'falsy' })
    .isURL().withMessage('Invalid Twitter URL'),
  body('socialLinks.instagram')
    .optional({ values: 'falsy' })
    .isURL().withMessage('Invalid Instagram URL'),
  body('socialLinks.linkedin')
    .optional({ values: 'falsy' })
    .isURL().withMessage('Invalid LinkedIn URL'),
];

const updateTrainerValidation = [
  body('name')
    .optional()
    .trim()
    .isLength({ max: 100 }).withMessage('Name cannot exceed 100 characters'),
  body('specialization')
    .optional()
    .trim()
    .isLength({ max: 200 }).withMessage('Specialization cannot exceed 200 characters'),
  body('experience')
    .optional()
    .isInt({ min: 0 }).withMessage('Experience must be a non-negative number'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 2000 }).withMessage('Description cannot exceed 2000 characters'),
];

module.exports = { createTrainerValidation, updateTrainerValidation };
