const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User is required'],
    },
    trainer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Trainer',
      default: null,
    },
    class: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Class',
      default: null,
    },
    bookingDate: {
      type: Date,
      required: [true, 'Booking date is required'],
    },
    bookingTime: {
      type: String,
      required: [true, 'Booking time is required'],
    },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'cancelled', 'completed'],
      default: 'confirmed',
    },
  },
  { timestamps: true }
);

bookingSchema.index({ user: 1, bookingDate: 1 });
bookingSchema.index({ class: 1, bookingDate: 1 });

bookingSchema.pre('validate', function (next) {
  if (!this.trainer && !this.class) {
    this.invalidate('trainer', 'Either trainer or class must be specified');
    this.invalidate('class', 'Either trainer or class must be specified');
  }
  next();
});

module.exports = mongoose.model('Booking', bookingSchema);
