const express = require('express');
const router = express.Router();
const {
  getAnnouncements,
  getAnnouncement,
  createAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
} = require('../controllers/announcementController');
const { protect, authorize } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { createAnnouncementValidation, updateAnnouncementValidation } = require('../validators/announcement');

router.get('/', getAnnouncements);
router.get('/:id', getAnnouncement);

router.use(protect);
router.use(authorize('admin'));

router.post('/', createAnnouncementValidation, validate, createAnnouncement);
router.put('/:id', updateAnnouncementValidation, validate, updateAnnouncement);
router.delete('/:id', deleteAnnouncement);

module.exports = router;
