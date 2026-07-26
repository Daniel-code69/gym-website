const User = require('../models/User');
const Trainer = require('../models/Trainer');
const Booking = require('../models/Booking');
const Class = require('../models/Class');
const MembershipPlan = require('../models/MembershipPlan');
const Contact = require('../models/Contact');
const Gallery = require('../models/Gallery');
const Announcement = require('../models/Announcement');
const asyncHandler = require('../utils/asyncHandler');
const { sendResponse } = require('../utils/helpers');

const getStats = asyncHandler(async (req, res) => {
  const [
    totalUsers,
    totalTrainers,
    totalBookings,
    totalClasses,
    totalMemberships,
    totalMessages,
    totalGallery,
    totalAnnouncements,
    recentBookings,
    recentMessages,
    membershipStats,
  ] = await Promise.all([
    User.countDocuments({ role: 'user' }),
    Trainer.countDocuments(),
    Booking.countDocuments(),
    Class.countDocuments(),
    MembershipPlan.countDocuments(),
    Contact.countDocuments(),
    Gallery.countDocuments(),
    Announcement.countDocuments(),
    Booking.find()
      .populate('user', 'name email')
      .populate('class', 'title')
      .sort('-createdAt')
      .limit(5)
      .lean(),
    Contact.find().sort('-createdAt').limit(5).lean(),
    User.aggregate([
      { $match: { role: 'user' } },
      { $group: { _id: '$membershipStatus', count: { $sum: 1 } } },
    ]),
  ]);

  const usersByRole = await User.aggregate([
    { $group: { _id: '$role', count: { $sum: 1 } } },
  ]);

  const bookingsByStatus = await Booking.aggregate([
    { $group: { _id: '$status', count: { $sum: 1 } } },
  ]);

  sendResponse(res, 200, 'Dashboard stats fetched', {
    stats: {
      totalUsers,
      totalTrainers,
      totalBookings,
      totalClasses,
      totalMemberships,
      totalMessages,
      totalGallery,
      totalAnnouncements,
    },
    charts: {
      usersByRole,
      bookingsByStatus,
      membershipStats,
    },
    recent: {
      bookings: recentBookings,
      messages: recentMessages,
    },
  });
});

const getRecentActivity = asyncHandler(async (req, res) => {
  const [recentBookings, recentMessages, recentUsers] = await Promise.all([
    Booking.find()
      .populate('user', 'name')
      .sort('-createdAt')
      .limit(10)
      .lean(),
    Contact.find().sort('-createdAt').limit(10).lean(),
    User.find({ role: 'user' }).sort('-createdAt').limit(10).lean(),
  ]);

  sendResponse(res, 200, 'Recent activity fetched', {
    bookings: recentBookings,
    messages: recentMessages,
    users: recentUsers,
  });
});

module.exports = {
  getStats,
  getRecentActivity,
};
