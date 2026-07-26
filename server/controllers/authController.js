const crypto = require('crypto');
const authService = require('../services/authService');
const emailService = require('../services/emailService');
const { sendTokenResponse } = require('../utils/generateToken');
const asyncHandler = require('../utils/asyncHandler');
const { sendResponse } = require('../utils/helpers');
const env = require('../config/env');

const register = asyncHandler(async (req, res) => {
  const { name, email, password, phone } = req.body;
  const user = await authService.createUser({ name, email, password, phone });

  try {
    await emailService.sendWelcomeEmail(user);
  } catch (err) {
    console.warn('Welcome email failed to send:', err.message);
  }

  sendTokenResponse(user, 201, res);
  res._responseData = { message: 'User registered successfully' };
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await authService.authenticateUser(email, password);
  sendTokenResponse(user, 200, res);
  res._responseData = { message: 'Login successful' };
});

const logout = asyncHandler(async (req, res) => {
  res.cookie('token', 'none', {
    expires: new Date(Date.now() + 5 * 1000),
    httpOnly: true,
  });
  res.cookie('refreshToken', 'none', {
    expires: new Date(Date.now() + 5 * 1000),
    httpOnly: true,
    path: '/api/auth/refresh',
  });

  sendResponse(res, 200, 'Logged out successfully');
});

const getMe = asyncHandler(async (req, res) => {
  const user = await authService.getUserById(req.user._id);
  sendResponse(res, 200, 'User profile fetched', { user });
});

const updateProfile = asyncHandler(async (req, res) => {
  const allowedFields = ['name', 'phone', 'gender', 'age'];
  const updates = {};
  for (const field of allowedFields) {
    if (req.body[field] !== undefined) {
      updates[field] = req.body[field];
    }
  }

  if (req.file) {
    updates.profileImage = req.file.filename;
  }

  const user = await authService.getUserById(req.user._id);
  Object.assign(user, updates);
  await user.save();

  sendResponse(res, 200, 'Profile updated successfully', { user });
});

const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  await authService.updateUserPassword(req.user._id, currentPassword, newPassword);
  sendResponse(res, 200, 'Password changed successfully');
});

const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;
  const { user, resetToken } = await authService.setResetToken(email);

  const resetUrl = `${env.CLIENT_URL}/reset-password/${resetToken}`;

  try {
    await emailService.sendPasswordResetEmail(user.email, resetUrl);
    sendResponse(res, 200, 'Password reset email sent');
  } catch (err) {
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;
    await user.save({ validateBeforeSave: false });
    throw new AppError('Failed to send reset email. Try again later.', 500);
  }
});

const resetPassword = asyncHandler(async (req, res) => {
  const { token } = req.params;
  const { password } = req.body;
  await authService.resetPassword(token, password);
  sendResponse(res, 200, 'Password reset successful');
});

const refreshToken = asyncHandler(async (req, res) => {
  const { verifyRefreshToken, generateAccessToken } = require('../utils/generateToken');
  const User = require('../models/User');

  let token;
  if (req.cookies && req.cookies.refreshToken) {
    token = req.cookies.refreshToken;
  } else if (req.body.refreshToken) {
    token = req.body.refreshToken;
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'No refresh token provided',
    });
  }

  const decoded = verifyRefreshToken(token);
  const user = await User.findById(decoded.id);

  if (!user) {
    return res.status(401).json({
      success: false,
      message: 'User not found',
    });
  }

  const accessToken = generateAccessToken(user._id, user.role);

  res.status(200).json({
    success: true,
    message: 'Token refreshed',
    data: {
      accessToken,
    },
  });
});

module.exports = {
  register,
  login,
  logout,
  getMe,
  updateProfile,
  changePassword,
  forgotPassword,
  resetPassword,
  refreshToken,
};
