const express = require('express');
const router = express.Router();
const { sendMessage, getMessages, getChatHistory } = require('../controllers/chatController');
const { auth } = require('../middleware/auth');

router.post('/send', auth, sendMessage);
router.get('/messages', auth, getMessages);
router.get('/history', auth, getChatHistory);

module.exports = router;
