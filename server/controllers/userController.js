const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');
const { sendResponse, paginate, buildPaginationResult } = require('../utils/helpers');
const AppError = require('../utils/AppError');

const getUsers = asyncHandler(async (req, res) => {
  const { page: p, limit: l } = req.query;
  const { page, limit, skip } = paginate(p, l);

  const [users, total] = await Promise.all([
    User.find().populate('membership').skip(skip).limit(limit).sort('-createdAt'),
    User.countDocuments(),
  ]);

  sendResponse(res, 200, 'Users fetched', { users }, {
    pagination: buildPaginationResult(total, page, limit),
  });
});

const getUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).populate('membership');
  if (!user) throw new AppError('User not found', 404);
  sendResponse(res, 200, 'User fetched', { user });
});

const updateUser = asyncHandler(async (req, res) => {
  const allowedFields = ['name', 'phone', 'gender', 'age', 'role', 'membership', 'membershipStatus'];
  const updates = {};
  for (const field of allowedFields) {
    if (req.body[field] !== undefined) {
      updates[field] = req.body[field];
    }
  }

  const user = await User.findByIdAndUpdate(req.params.id, updates, {
    new: true,
    runValidators: true,
  });

  if (!user) throw new AppError('User not found', 404);
  sendResponse(res, 200, 'User updated', { user });
});

const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) throw new AppError('User not found', 404);
  sendResponse(res, 200, 'User deleted');
});

const approveMembership = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) throw new AppError('User not found', 404);

  user.membership = req.body.membershipId || user.membership;
  user.membershipStatus = 'active';
  await user.save();

  sendResponse(res, 200, 'Membership approved', { user });
});

module.exports = {
  getUsers,
  getUser,
  updateUser,
  deleteUser,
  approveMembership,
};
