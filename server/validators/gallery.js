const { body } = require('express-validator');

const createGalleryValidation = [
  body('title')
    .trim()
    .notEmpty().withMessage('Title is required')
    .isLength({ max: 200 }).withMessage('Title cannot exceed 200 characters'),
];

module.exports = { createGalleryValidation };
