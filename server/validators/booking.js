const { body } = require('express-validator');
const mongoose = require('mongoose');

const timeRegex = /^([01]\d|2[0-3]):([0-5]\d)$/;

const createBookingValidation = [
  body('trainer')
    .optional({ values: 'falsy' })
    .custom((value) => {
      if (value && !mongoose.Types.ObjectId.isValid(value)) {
        throw new Error('Invalid trainer ID');
      }
      return true;
    }),
  body('class')
    .optional({ values: 'falsy' })
    .custom((value) => {
      if (value && !mongoose.Types.ObjectId.isValid(value)) {
        throw new Error('Invalid class ID');
      }
      return true;
    }),
  body('bookingDate')
    .notEmpty().withMessage('Booking date is required')
    .isISO8601().withMessage('Booking date must be a valid date'),
  body('bookingTime')
    .trim()
    .notEmpty().withMessage('Booking time is required')
    .matches(timeRegex).withMessage('Booking time must be in HH:MM format'),
  body('status')
    .optional()
    .isIn(['pending', 'confirmed', 'cancelled', 'completed']).withMessage('Invalid status'),
];

module.exports = { createBookingValidation };
