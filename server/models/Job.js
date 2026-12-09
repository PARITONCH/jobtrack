const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    company: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    location: { type: String, trim: true, default: '' },
    link: { type: String, trim: true, default: '' },
    notes: { type: String, default: '' },
    status: {
      type: String,
      enum: ['Wishlist', 'Applied', 'Interview', 'Offer', 'Rejected'],
      default: 'Applied'
    },
    appliedOn: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Job', jobSchema);
