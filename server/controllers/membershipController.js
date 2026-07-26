const MembershipPlan = require('../models/MembershipPlan');
const asyncHandler = require('../utils/asyncHandler');
const { sendResponse } = require('../utils/helpers');
const AppError = require('../utils/AppError');

const getMemberships = asyncHandler(async (req, res) => {
  const plans = await MembershipPlan.find().sort('price');
  sendResponse(res, 200, 'Membership plans fetched', { plans });
});

const getMembership = asyncHandler(async (req, res) => {
  const plan = await MembershipPlan.findById(req.params.id);
  if (!plan) throw new AppError('Membership plan not found', 404);
  sendResponse(res, 200, 'Membership plan fetched', { plan });
});

const createMembership = asyncHandler(async (req, res) => {
  const plan = await MembershipPlan.create(req.body);
  sendResponse(res, 201, 'Membership plan created', { plan });
});

const updateMembership = asyncHandler(async (req, res) => {
  const plan = await MembershipPlan.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!plan) throw new AppError('Membership plan not found', 404);
  sendResponse(res, 200, 'Membership plan updated', { plan });
});

const deleteMembership = asyncHandler(async (req, res) => {
  const plan = await MembershipPlan.findByIdAndDelete(req.params.id);
  if (!plan) throw new AppError('Membership plan not found', 404);
  sendResponse(res, 200, 'Membership plan deleted');
});

module.exports = {
  getMemberships,
  getMembership,
  createMembership,
  updateMembership,
  deleteMembership,
};
