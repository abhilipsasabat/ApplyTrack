const Application = require('../models/Application');

const getStats = async (req, res, next) => {
  try {
    const applications = await Application.find({ userId: req.user._id }).select('status deadline interviewDate');
    const now = new Date();
    const nextWeek = new Date(now);
    nextWeek.setDate(nextWeek.getDate() + 7);
    const deadlineSoon = applications.filter((item) =>
      item.deadline && new Date(item.deadline) >= now && new Date(item.deadline) <= nextWeek
    ).length;
    const interviewsScheduled = applications.filter((item) => item.interviewDate && new Date(item.interviewDate) >= now).length;
    const offers = applications.filter((item) => item.status === 'Selected').length;
    const conversionRate = applications.length ? Math.round((offers / applications.length) * 100) : 0;
    const counts = Object.fromEntries(applications.map((item) => [item.status, (applications.filter((row) => row.status === item.status).length)]));
    const statusDistribution = {
      Applied: counts.Applied || 0,
      Shortlisted: counts.Shortlisted || 0,
      'Interview Scheduled': counts['Interview Scheduled'] || 0,
      Selected: counts.Selected || 0,
      Rejected: counts.Rejected || 0,
      Withdrawn: counts.Withdrawn || 0,
    };

    res.json({
      success: true,
      stats: {
        total: applications.length,
        applied: statusDistribution.Applied,
        shortlisted: statusDistribution.Shortlisted,
        interviews: statusDistribution['Interview Scheduled'],
        offers: statusDistribution.Selected,
        rejected: statusDistribution.Rejected,
        deadlineSoon,
        interviewsScheduled,
        offerConversion: conversionRate,
        statusDistribution,
      },
    });
  } catch (error) {
    next(error);
  }
};

const getMonthlyActivity = async (req, res, next) => {
  try {
    const twelveMonthsAgo = new Date();
    twelveMonthsAgo.setMonth(twelveMonthsAgo.getMonth() - 11);
    twelveMonthsAgo.setDate(1);
    twelveMonthsAgo.setHours(0, 0, 0, 0);

    const activity = await Application.aggregate([
      { $match: { userId: req.user._id, applicationDate: { $gte: twelveMonthsAgo } } },
      { $group: { _id: { year: { $year: '$applicationDate' }, month: { $month: '$applicationDate' } }, count: { $sum: 1 } } },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
    ]);

    res.json({
      success: true,
      activity: activity.map((item) => ({
        month: new Date(item._id.year, item._id.month - 1).toLocaleString('en-US', { month: 'short' }),
        count: item.count,
      })),
    });
  } catch (error) {
    next(error);
  }
};

const getRecentApplications = async (req, res, next) => {
  try {
    const applications = await Application.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .limit(5);
    res.json({ success: true, applications });
  } catch (error) {
    next(error);
  }
};

module.exports = { getStats, getMonthlyActivity, getRecentApplications };
