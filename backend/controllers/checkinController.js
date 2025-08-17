const CheckIn = require('../models/CheckIn');

exports.createCheckIn = async (req, res) => {
  try {
    const { mood, sleepQuality, stressLevel, notes } = req.body;
    const checkIn = new CheckIn({
      userId: req.user._id,
      mood,
      sleepQuality,
      stressLevel,
      notes
    });
    await checkIn.save();
    res.status(201).json(checkIn);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getCheckIns = async (req, res) => {
  try {
    const checkIns = await CheckIn.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .limit(30);
    res.json(checkIns);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getCheckInStats = async (req, res) => {
  try {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    
    const stats = await CheckIn.aggregate([
      { $match: { userId: req.user._id, createdAt: { $gte: thirtyDaysAgo } } },
      {
        $group: {
          _id: null,
          avgMood: { $avg: '$mood' },
          avgSleep: { $avg: '$sleepQuality' },
          avgStress: { $avg: '$stressLevel' },
          totalCheckIns: { $sum: 1 }
        }
      }
    ]);
    
    res.json(stats[0] || { avgMood: 0, avgSleep: 0, avgStress: 0, totalCheckIns: 0 });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
