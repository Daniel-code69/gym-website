const Booking = require('../models/Booking');
const Class = require('../models/Class');
const asyncHandler = require('../utils/asyncHandler');
const { sendResponse, paginate, buildPaginationResult } = require('../utils/helpers');
const AppError = require('../utils/AppError');

const getBookings = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.user.role !== 'admin') {
    filter.user = req.user._id;
  } else if (req.query.userId) {
    filter.user = req.query.userId;
  }

  const { page: p, limit: l } = req.query;
  const { page, limit, skip } = paginate(p, l);

  const [bookings, total] = await Promise.all([
    Booking.find(filter)
      .populate('user', 'name email phone')
      .populate('trainer', 'name specialization')
      .populate('class', 'title day startTime endTime')
      .skip(skip)
      .limit(limit)
      .sort('-createdAt'),
    Booking.countDocuments(filter),
  ]);

  sendResponse(res, 200, 'Bookings fetched', { bookings }, {
    pagination: buildPaginationResult(total, page, limit),
  });
});

const getBooking = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id)
    .populate('user', 'name email phone')
    .populate('trainer', 'name specialization')
    .populate('class', 'title day startTime endTime');

  if (!booking) throw new AppError('Booking not found', 404);

  if (req.user.role !== 'admin' && booking.user._id.toString() !== req.user._id.toString()) {
    throw new AppError('Not authorized to view this booking', 403);
  }

  sendResponse(res, 200, 'Booking fetched', { booking });
});

const createBooking = asyncHandler(async (req, res) => {
  const data = {
    ...req.body,
    user: req.user._id,
  };

  if (data.class) {
    const classItem = await Class.findById(data.class);
    if (classItem) {
      const count = await Booking.countDocuments({
        class: data.class,
        bookingDate: data.bookingDate,
        status: { $ne: 'cancelled' },
      });
      if (count >= classItem.capacity) {
        throw new AppError('Class is fully booked for this date', 400);
      }
    }
  }

  const booking = await Booking.create(data);
  const populated = await booking.populate([
    { path: 'user', select: 'name email phone' },
    { path: 'trainer', select: 'name specialization' },
    { path: 'class', select: 'title day startTime endTime' },
  ]);

  sendResponse(res, 201, 'Booking created', { booking: populated });
});

const updateBooking = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id);
  if (!booking) throw new AppError('Booking not found', 404);

  if (req.user.role !== 'admin' && booking.user.toString() !== req.user._id.toString()) {
    throw new AppError('Not authorized to update this booking', 403);
  }

  Object.assign(booking, req.body);
  await booking.save();

  const populated = await booking.populate([
    { path: 'user', select: 'name email phone' },
    { path: 'trainer', select: 'name specialization' },
    { path: 'class', select: 'title day startTime endTime' },
  ]);

  sendResponse(res, 200, 'Booking updated', { booking: populated });
});

const cancelBooking = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id);
  if (!booking) throw new AppError('Booking not found', 404);

  if (req.user.role !== 'admin' && booking.user.toString() !== req.user._id.toString()) {
    throw new AppError('Not authorized to cancel this booking', 403);
  }

  booking.status = 'cancelled';
  await booking.save();

  sendResponse(res, 200, 'Booking cancelled', { booking });
});

const deleteBooking = asyncHandler(async (req, res) => {
  const booking = await Booking.findByIdAndDelete(req.params.id);
  if (!booking) throw new AppError('Booking not found', 404);

  if (req.user.role !== 'admin' && booking.user.toString() !== req.user._id.toString()) {
    throw new AppError('Not authorized to delete this booking', 403);
  }

  sendResponse(res, 200, 'Booking deleted');
});

module.exports = {
  getBookings,
  getBooking,
  createBooking,
  updateBooking,
  cancelBooking,
  deleteBooking,
};
