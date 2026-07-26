const Gallery = require('../models/Gallery');
const asyncHandler = require('../utils/asyncHandler');
const { sendResponse } = require('../utils/helpers');
const AppError = require('../utils/AppError');

const getGalleryItems = asyncHandler(async (req, res) => {
  const items = await Gallery.find().sort('-createdAt');
  sendResponse(res, 200, 'Gallery items fetched', { items });
});

const getGalleryItem = asyncHandler(async (req, res) => {
  const item = await Gallery.findById(req.params.id);
  if (!item) throw new AppError('Gallery item not found', 404);
  sendResponse(res, 200, 'Gallery item fetched', { item });
});

const createGalleryItem = asyncHandler(async (req, res) => {
  if (!req.file) throw new AppError('Image is required', 400);

  const item = await Gallery.create({
    title: req.body.title,
    image: req.file.filename,
  });

  sendResponse(res, 201, 'Gallery item created', { item });
});

const updateGalleryItem = asyncHandler(async (req, res) => {
  const data = { title: req.body.title };
  if (req.file) data.image = req.file.filename;

  const item = await Gallery.findByIdAndUpdate(req.params.id, data, {
    new: true,
    runValidators: true,
  });

  if (!item) throw new AppError('Gallery item not found', 404);
  sendResponse(res, 200, 'Gallery item updated', { item });
});

const deleteGalleryItem = asyncHandler(async (req, res) => {
  const item = await Gallery.findByIdAndDelete(req.params.id);
  if (!item) throw new AppError('Gallery item not found', 404);
  sendResponse(res, 200, 'Gallery item deleted');
});

module.exports = {
  getGalleryItems,
  getGalleryItem,
  createGalleryItem,
  updateGalleryItem,
  deleteGalleryItem,
};
