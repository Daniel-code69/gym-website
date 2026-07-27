const nodemailer = require('nodemailer');
const env = require('../config/env');

let transporter;

const isEmailConfigured = () => {
  return !!(env.SMTP_HOST && env.SMTP_USER && env.SMTP_PASS);
};

const getTransporter = () => {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: env.SMTP_HOST,
      port: env.SMTP_PORT,
      auth: {
        user: env.SMTP_USER,
        pass: env.SMTP_PASS,
      },
    });
  }
  return transporter;
};

const sendEmail = async (options) => {
  if (!isEmailConfigured()) {
    console.warn(`Email not sent — SMTP not configured. Would send to: ${options.to}, subject: "${options.subject}"`);
    return { messageId: 'mock', accepted: [options.to] };
  }
  const t = getTransporter();
  const mailOptions = {
    from: `IronForge Fitness <${env.SMTP_FROM}>`,
    to: options.to,
    subject: options.subject,
    html: options.html,
  };
  const info = await t.sendMail(mailOptions);
  return info;
};

const sendPasswordResetEmail = async (email, resetUrl) => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #e63946;">Password Reset Request</h2>
      <p>You requested a password reset for your IronForge Fitness account.</p>
      <p>Click the button below to reset your password. This link expires in 10 minutes.</p>
      <a href="${resetUrl}" 
         style="display: inline-block; padding: 12px 24px; background-color: #e63946; color: #ffffff; text-decoration: none; border-radius: 4px; margin: 16px 0;">
        Reset Password
      </a>
      <p style="color: #666; font-size: 12px;">If you didn't request this, please ignore this email.</p>
    </div>
  `;
  return sendEmail({
    to: email,
    subject: 'IronForge Fitness - Password Reset Request',
    html,
  });
};

const sendContactNotification = async (contactData) => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #e63946;">New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${contactData.name}</p>
      <p><strong>Email:</strong> ${contactData.email}</p>
      <p><strong>Phone:</strong> ${contactData.phone || 'N/A'}</p>
      <p><strong>Subject:</strong> ${contactData.subject}</p>
      <p><strong>Message:</strong></p>
      <p>${contactData.message}</p>
    </div>
  `;
  return sendEmail({
    to: env.SMTP_FROM,
    subject: `New Contact: ${contactData.subject}`,
    html,
  });
};

const sendWelcomeEmail = async (user) => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #e63946;">Welcome to IronForge Fitness!</h2>
      <p>Hi ${user.name},</p>
      <p>Welcome to IronForge Fitness! We're excited to have you join our community.</p>
      <p>Start exploring our classes, trainers, and membership plans to begin your fitness journey.</p>
      <a href="${env.CLIENT_URL}" 
         style="display: inline-block; padding: 12px 24px; background-color: #e63946; color: #ffffff; text-decoration: none; border-radius: 4px; margin: 16px 0;">
        Get Started
      </a>
    </div>
  `;
  return sendEmail({
    to: user.email,
    subject: 'Welcome to IronForge Fitness!',
    html,
  });
};

module.exports = {
  sendEmail,
  sendPasswordResetEmail,
  sendContactNotification,
  sendWelcomeEmail,
};
