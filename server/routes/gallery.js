const express = require('express');
const router = express.Router();
const {
  getGalleryItems,
  getGalleryItem,
  createGalleryItem,
  updateGalleryItem,
  deleteGalleryItem,
} = require('../controllers/galleryController');
const { protect, authorize } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { uploadSingleImage } = require('../middleware/upload');
const { createGalleryValidation } = require('../validators/gallery');

router.get('/', getGalleryItems);
router.get('/:id', getGalleryItem);

router.use(protect);
router.use(authorize('admin'));

router.post('/', uploadSingleImage, createGalleryValidation, validate, createGalleryItem);
router.put('/:id', uploadSingleImage, updateGalleryItem);
router.delete('/:id', deleteGalleryItem);

module.exports = router;
