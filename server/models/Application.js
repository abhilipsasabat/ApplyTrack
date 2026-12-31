const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    companyName: { type: String, required: true, trim: true },
    jobRole: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    jobType: { type: String, enum: ['Internship', 'Full-time', 'Part-time'], default: 'Full-time' },
    location: { type: String, default: '' },
    workMode: { type: String, enum: ['Remote', 'Hybrid', 'On-site'], default: 'On-site' },
    applicationDate: { type: Date, default: Date.now },
    deadline: { type: Date },
    salary: { type: String, default: '' },
    status: {
      type: String,
      enum: ['Applied', 'Shortlisted', 'Interview Scheduled', 'Selected', 'Rejected', 'Withdrawn'],
      default: 'Applied',
      index: true,
    },
    applicationUrl: { type: String, default: '' },
    interviewDate: { type: Date },
    interviewNotes: { type: String, default: '' },
    notes: { type: String, default: '' },
  },
  { timestamps: true }
);

applicationSchema.index({ userId: 1, applicationDate: -1 });

module.exports = mongoose.model('Application', applicationSchema);
