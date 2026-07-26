const express = require('express');
const router = express.Router();
const {
  getClasses,
  getClass,
  createClass,
  updateClass,
  deleteClass,
} = require('../controllers/classController');
const { protect, authorize } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { createClassValidation, updateClassValidation } = require('../validators/class');

router.get('/', getClasses);
router.get('/:id', getClass);

router.use(protect);
router.use(authorize('admin'));

router.post('/', createClassValidation, validate, createClass);
router.put('/:id', updateClassValidation, validate, updateClass);
router.delete('/:id', deleteClass);

module.exports = router;
