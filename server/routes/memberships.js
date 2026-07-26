const express = require('express');
const router = express.Router();
const {
  getMemberships,
  getMembership,
  createMembership,
  updateMembership,
  deleteMembership,
} = require('../controllers/membershipController');
const { protect, authorize } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { createMembershipValidation, updateMembershipValidation } = require('../validators/membership');

router.get('/', getMemberships);
router.get('/:id', getMembership);

router.use(protect);
router.use(authorize('admin'));

router.post('/', createMembershipValidation, validate, createMembership);
router.put('/:id', updateMembershipValidation, validate, updateMembership);
router.delete('/:id', deleteMembership);

module.exports = router;
