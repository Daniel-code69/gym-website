const express = require('express');
const router = express.Router();
const {
  getBookings,
  getBooking,
  createBooking,
  updateBooking,
  cancelBooking,
  deleteBooking,
} = require('../controllers/bookingController');
const { protect } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { createBookingValidation } = require('../validators/booking');

router.use(protect);

router.get('/', getBookings);
router.get('/:id', getBooking);
router.post('/', createBookingValidation, validate, createBooking);
router.put('/:id', updateBooking);
router.put('/:id/cancel', cancelBooking);
router.delete('/:id', deleteBooking);

module.exports = router;
