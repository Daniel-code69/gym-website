const express = require('express');
const router = express.Router();
const {
  getMessages,
  getMessage,
  createMessage,
  markAsRead,
  deleteMessage,
} = require('../controllers/contactController');
const { protect, authorize } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { createContactValidation } = require('../validators/contact');

router.post('/', createContactValidation, validate, createMessage);

router.use(protect);
router.use(authorize('admin'));

router.get('/', getMessages);
router.get('/:id', getMessage);
router.put('/:id/read', markAsRead);
router.delete('/:id', deleteMessage);

module.exports = router;
