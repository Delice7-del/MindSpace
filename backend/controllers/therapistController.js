const Therapist = require('../models/Therapist');
const User = require('../models/User');

exports.getTherapists = async (req, res) => {
  try {
    const { specialization, location } = req.query;
    let query = {};
    
    if (specialization) query.specializations = { $in: [specialization] };
    if (location) query.location = { $regex: location, $options: 'i' };
    
    const therapists = await Therapist.find(query).populate('userId', 'name email');
    
    // If no therapists in database, return sample data
    if (therapists.length === 0) {
      const sampleTherapists = [
        {
          _id: '1',
          name: 'Dr. Sarah Johnson',
          specialization: 'Clinical Psychologist',
          specializations: ['Anxiety', 'Depression', 'CBT'],
          location: 'New York, NY',
          imageUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop'
        },
        {
          _id: '2',
          name: 'Dr. Michael Chen',
          specialization: 'Family Therapist',
          specializations: ['Family', 'Relationships', 'Trauma'],
          location: 'Los Angeles, CA',
          imageUrl: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=300&h=300&fit=crop'
        },
        {
          _id: '3',
          name: 'Dr. Emily Rodriguez',
          specialization: 'Child Psychologist',
          specializations: ['Children', 'ADHD', 'Play Therapy'],
          location: 'Chicago, IL',
          imageUrl: 'https://images.unsplash.com/photo-1580894908361-967195033215?w=300&h=300&fit=crop'
        }
      ];
      return res.json(sampleTherapists);
    }
    
    res.json(therapists);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getTherapist = async (req, res) => {
  try {
    const therapist = await Therapist.findById(req.params.id).populate('userId', 'name email');
    if (!therapist) {
      return res.status(404).json({ error: 'Therapist not found' });
    }
    res.json(therapist);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.bookSession = async (req, res) => {
  try {
    const { date, time, sessionType } = req.body;
    const therapistId = req.params.id;
    
    // Here you would typically create a booking/session model
    // For now, we'll return a success message
    res.json({ 
      message: 'Session booked successfully',
      booking: {
        therapistId,
        userId: req.user._id,
        date,
        time,
        sessionType,
        status: 'confirmed'
      }
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getTherapistProfile = async (req, res) => {
  try {
    const therapist = await Therapist.findOne({ userId: req.user._id });
    if (!therapist) {
      return res.status(404).json({ error: 'Therapist profile not found' });
    }
    res.json(therapist);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
