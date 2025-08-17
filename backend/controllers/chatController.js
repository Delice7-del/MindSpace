const Message = require('../models/Message');

exports.sendMessage = async (req, res) => {
  try {
    const { content, recipientId, messageType = 'text' } = req.body;
    const message = new Message({
      senderId: req.user._id,
      recipientId,
      content,
      messageType
    });
    await message.save();
    res.status(201).json(message);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getMessages = async (req, res) => {
  try {
    const { recipientId } = req.query;
    const messages = await Message.find({
      $or: [
        { senderId: req.user._id, recipientId },
        { senderId: recipientId, recipientId: req.user._id }
      ]
    }).sort({ createdAt: 1 });
    res.json(messages);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getChatHistory = async (req, res) => {
  try {
    const chats = await Message.aggregate([
      {
        $match: {
          $or: [
            { senderId: req.user._id },
            { recipientId: req.user._id }
          ]
        }
      },
      {
        $group: {
          _id: {
            $cond: [
              { $eq: ['$senderId', req.user._id] },
              '$recipientId',
              '$senderId'
            ]
          },
          lastMessage: { $last: '$$ROOT' }
        }
      },
      { $sort: { 'lastMessage.createdAt': -1 } }
    ]);
    
    res.json(chats);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
