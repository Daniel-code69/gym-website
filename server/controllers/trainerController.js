const Trainer = require('../models/Trainer');
const asyncHandler = require('../utils/asyncHandler');
const { sendResponse, paginate, buildPaginationResult } = require('../utils/helpers');
const AppError = require('../utils/AppError');

const getTrainers = asyncHandler(async (req, res) => {
  const trainers = await Trainer.find().sort('name');
  sendResponse(res, 200, 'Trainers fetched', { trainers });
});

const getTrainer = asyncHandler(async (req, res) => {
  const trainer = await Trainer.findById(req.params.id);
  if (!trainer) throw new AppError('Trainer not found', 404);
  sendResponse(res, 200, 'Trainer fetched', { trainer });
});

const createTrainer = asyncHandler(async (req, res) => {
  const data = { ...req.body };
  if (req.file) data.image = req.file.filename;

  const trainer = await Trainer.create(data);
  sendResponse(res, 201, 'Trainer created', { trainer });
});

const updateTrainer = asyncHandler(async (req, res) => {
  const data = { ...req.body };
  if (req.file) data.image = req.file.filename;

  const trainer = await Trainer.findByIdAndUpdate(req.params.id, data, {
    new: true,
    runValidators: true,
  });

  if (!trainer) throw new AppError('Trainer not found', 404);
  sendResponse(res, 200, 'Trainer updated', { trainer });
});

const deleteTrainer = asyncHandler(async (req, res) => {
  const trainer = await Trainer.findByIdAndDelete(req.params.id);
  if (!trainer) throw new AppError('Trainer not found', 404);
  sendResponse(res, 200, 'Trainer deleted');
});

module.exports = {
  getTrainers,
  getTrainer,
  createTrainer,
  updateTrainer,
  deleteTrainer,
};
