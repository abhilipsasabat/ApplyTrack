const mongoose = require('mongoose');
const Application = require('../models/Application');

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

const listApplications = async (req, res, next) => {
  try {
    const page = Number(req.query.page || 1);
    const limit = Number(req.query.limit || 10);
    const filters = { userId: req.user._id };

    if (req.query.search) {
      const search = new RegExp(req.query.search.trim(), 'i');
      filters.$or = [{ companyName: search }, { jobRole: search }];
    }
    if (req.query.status) filters.status = req.query.status;
    if (req.query.jobType) filters.jobType = req.query.jobType;
    if (req.query.workMode) filters.workMode = req.query.workMode;

    const sort = req.query.sort === 'company'
      ? { companyName: 1 }
      : req.query.sort === 'oldest'
        ? { applicationDate: 1 }
        : { applicationDate: -1 };

    const [applications, total] = await Promise.all([
      Application.find(filters).sort(sort).skip((page - 1) * limit).limit(limit),
      Application.countDocuments(filters),
    ]);

    res.json({
      success: true,
      applications,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (error) {
    next(error);
  }
};

const getApplication = async (req, res, next) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid application ID' });
    }
    const application = await Application.findOne({ _id: req.params.id, userId: req.user._id });
    if (!application) {
      return res.status(404).json({ success: false, message: 'Application not found' });
    }
    res.json({ success: true, application });
  } catch (error) {
    next(error);
  }
};

const createApplication = async (req, res, next) => {
  try {
    const application = await Application.create({ ...req.body, userId: req.user._id });
    res.status(201).json({ success: true, application });
  } catch (error) {
    next(error);
  }
};

const updateApplication = async (req, res, next) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid application ID' });
    }
    const application = await Application.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!application) {
      return res.status(404).json({ success: false, message: 'Application not found' });
    }
    res.json({ success: true, application });
  } catch (error) {
    next(error);
  }
};

const deleteApplication = async (req, res, next) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid application ID' });
    }
    const application = await Application.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!application) {
      return res.status(404).json({ success: false, message: 'Application not found' });
    }
    res.json({ success: true, message: 'Application deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  listApplications,
  getApplication,
  createApplication,
  updateApplication,
  deleteApplication,
};
