const Announcement = require('../models/Announcement');
const asyncHandler = require('../utils/asyncHandler');
const { sendResponse } = require('../utils/helpers');
const AppError = require('../utils/AppError');

const getAnnouncements = asyncHandler(async (req, res) => {
  const announcements = await Announcement.find().sort('-createdAt');
  sendResponse(res, 200, 'Announcements fetched', { announcements });
});

const getAnnouncement = asyncHandler(async (req, res) => {
  const announcement = await Announcement.findById(req.params.id);
  if (!announcement) throw new AppError('Announcement not found', 404);
  sendResponse(res, 200, 'Announcement fetched', { announcement });
});

const createAnnouncement = asyncHandler(async (req, res) => {
  const announcement = await Announcement.create(req.body);
  sendResponse(res, 201, 'Announcement created', { announcement });
});

const updateAnnouncement = asyncHandler(async (req, res) => {
  const announcement = await Announcement.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!announcement) throw new AppError('Announcement not found', 404);
  sendResponse(res, 200, 'Announcement updated', { announcement });
});

const deleteAnnouncement = asyncHandler(async (req, res) => {
  const announcement = await Announcement.findByIdAndDelete(req.params.id);
  if (!announcement) throw new AppError('Announcement not found', 404);
  sendResponse(res, 200, 'Announcement deleted');
});

module.exports = {
  getAnnouncements,
  getAnnouncement,
  createAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
};
