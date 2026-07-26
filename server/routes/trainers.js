const express = require('express');
const router = express.Router();
const {
  getTrainers,
  getTrainer,
  createTrainer,
  updateTrainer,
  deleteTrainer,
} = require('../controllers/trainerController');
const { protect, authorize } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { uploadSingleImage } = require('../middleware/upload');
const { createTrainerValidation, updateTrainerValidation } = require('../validators/trainer');

router.get('/', getTrainers);
router.get('/:id', getTrainer);

router.use(protect);
router.use(authorize('admin'));

router.post('/', uploadSingleImage, createTrainerValidation, validate, createTrainer);
router.put('/:id', uploadSingleImage, updateTrainerValidation, validate, updateTrainer);
router.delete('/:id', deleteTrainer);

module.exports = router;
