const Class = require('../models/Class');
const asyncHandler = require('../utils/asyncHandler');
const { sendResponse } = require('../utils/helpers');
const AppError = require('../utils/AppError');

const getClasses = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.day) filter.day = req.query.day.toLowerCase();
  if (req.query.trainer) filter.trainer = req.query.trainer;

  const classes = await Class.find(filter).populate('trainer').sort({ day: 1, startTime: 1 });
  sendResponse(res, 200, 'Classes fetched', { classes });
});

const getClass = asyncHandler(async (req, res) => {
  const classItem = await Class.findById(req.params.id).populate('trainer');
  if (!classItem) throw new AppError('Class not found', 404);
  sendResponse(res, 200, 'Class fetched', { class: classItem });
});

const createClass = asyncHandler(async (req, res) => {
  const classItem = await Class.create(req.body);
  sendResponse(res, 201, 'Class created', { class: classItem });
});

const updateClass = asyncHandler(async (req, res) => {
  const classItem = await Class.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!classItem) throw new AppError('Class not found', 404);
  sendResponse(res, 200, 'Class updated', { class: classItem });
});

const deleteClass = asyncHandler(async (req, res) => {
  const classItem = await Class.findByIdAndDelete(req.params.id);
  if (!classItem) throw new AppError('Class not found', 404);
  sendResponse(res, 200, 'Class deleted');
});

module.exports = {
  getClasses,
  getClass,
  createClass,
  updateClass,
  deleteClass,
};
