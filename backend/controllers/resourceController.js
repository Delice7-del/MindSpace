const Resource = require('../models/Resource');

exports.getResources = async (req, res) => {
  try {
    const { category, search } = req.query;
    let query = {};
    
    if (category) query.category = category;
    if (search) query.title = { $regex: search, $options: 'i' };
    
    const resources = await Resource.find(query).sort({ createdAt: -1 });
    
    // If no resources in database, return sample data
    if (resources.length === 0) {
      const sampleResources = [
        {
          _id: '1',
          title: 'Understanding Anxiety',
          content: 'Learn about anxiety triggers and effective coping mechanisms.',
          category: 'Mental Health',
          tags: ['anxiety', 'coping', 'mental health'],
          imageUrl: 'https://images.unsplash.com/photo-1474418397713-7ede21d49118?w=800&h=600&fit=crop'
        },
        {
          _id: '2',
          title: 'Mindfulness & Meditation',
          content: 'Discover the power of mindfulness and guided meditation techniques.',
          category: 'Wellness',
          tags: ['mindfulness', 'meditation', 'wellness'],
          imageUrl: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&h=600&fit=crop'
        },
        {
          _id: '3',
          title: 'Sleep & Mental Health',
          content: 'Understanding the crucial connection between sleep and mental well-being.',
          category: 'Sleep',
          tags: ['sleep', 'mental health', 'wellness'],
          imageUrl: 'https://images.unsplash.com/photo-1511295742362-92c96b1cf484?w=800&h=600&fit=crop'
        }
      ];
      return res.json(sampleResources);
    }
    
    res.json(resources);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getResource = async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id);
    if (!resource) {
      return res.status(404).json({ error: 'Resource not found' });
    }
    res.json(resource);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.createResource = async (req, res) => {
  try {
    const { title, content, category, tags, imageUrl } = req.body;
    const resource = new Resource({
      title,
      content,
      category,
      tags,
      imageUrl,
      author: req.user._id
    });
    await resource.save();
    res.status(201).json(resource);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.updateResource = async (req, res) => {
  try {
    const resource = await Resource.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!resource) {
      return res.status(404).json({ error: 'Resource not found' });
    }
    res.json(resource);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deleteResource = async (req, res) => {
  try {
    const resource = await Resource.findByIdAndDelete(req.params.id);
    if (!resource) {
      return res.status(404).json({ error: 'Resource not found' });
    }
    res.json({ message: 'Resource deleted successfully' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
