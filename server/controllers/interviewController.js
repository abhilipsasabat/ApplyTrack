const mongoose = require('mongoose');
const Application = require('../models/Application');

const getInterviews = async (req, res, next) => {
  try {
    const now = new Date();
    const [upcoming, completed] = await Promise.all([
      Application.find({
        userId: req.user._id,
        interviewDate: { $gte: now },
      }).sort({ interviewDate: 1 }),
      Application.find({
        userId: req.user._id,
        interviewDate: { $lt: now },
      }).sort({ interviewDate: -1 }),
    ]);

    res.json({ success: true, interviews: upcoming, upcoming, completed });
  } catch (error) {
    next(error);
  }
};

const updateInterview = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid application ID' });
    }

    const updates = {};
    if (req.body.interviewNotes !== undefined) updates.interviewNotes = req.body.interviewNotes;
    if (req.body.interviewDate !== undefined) updates.interviewDate = req.body.interviewDate;
    if (req.body.status !== undefined) updates.status = req.body.status;

    const application = await Application.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      { $set: updates },
      { new: true, runValidators: true }
    );
    if (!application) {
      return res.status(404).json({ success: false, message: 'Interview application not found' });
    }
    res.json({ success: true, interview: application });
  } catch (error) {
    next(error);
  }
};

module.exports = { getInterviews, updateInterview };
