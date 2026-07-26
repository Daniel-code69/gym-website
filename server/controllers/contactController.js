const Contact = require('../models/Contact');
const emailService = require('../services/emailService');
const asyncHandler = require('../utils/asyncHandler');
const { sendResponse, paginate, buildPaginationResult } = require('../utils/helpers');

const getMessages = asyncHandler(async (req, res) => {
  const { page: p, limit: l, isRead } = req.query;
  const { page, limit, skip } = paginate(p, l);

  const filter = {};
  if (isRead !== undefined) filter.isRead = isRead === 'true';

  const [messages, total] = await Promise.all([
    Contact.find(filter).skip(skip).limit(limit).sort('-createdAt'),
    Contact.countDocuments(filter),
  ]);

  sendResponse(res, 200, 'Messages fetched', { messages }, {
    pagination: buildPaginationResult(total, page, limit),
  });
});

const getMessage = asyncHandler(async (req, res) => {
  const message = await Contact.findById(req.params.id);
  if (!message) throw new AppError('Message not found', 404);
  sendResponse(res, 200, 'Message fetched', { message });
});

const createMessage = asyncHandler(async (req, res) => {
  const message = await Contact.create(req.body);

  try {
    await emailService.sendContactNotification(req.body);
  } catch (err) {
    console.warn('Contact notification email failed:', err.message);
  }

  sendResponse(res, 201, 'Message sent successfully', { message });
});

const markAsRead = asyncHandler(async (req, res) => {
  const message = await Contact.findByIdAndUpdate(
    req.params.id,
    { isRead: true },
    { new: true }
  );
  if (!message) throw new AppError('Message not found', 404);
  sendResponse(res, 200, 'Message marked as read', { message });
});

const deleteMessage = asyncHandler(async (req, res) => {
  const message = await Contact.findByIdAndDelete(req.params.id);
  if (!message) throw new AppError('Message not found', 404);
  sendResponse(res, 200, 'Message deleted');
});

module.exports = {
  getMessages,
  getMessage,
  createMessage,
  markAsRead,
  deleteMessage,
};
