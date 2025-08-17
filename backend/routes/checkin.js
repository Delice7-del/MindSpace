const express = require('express');
const router = express.Router();
const { createCheckIn, getCheckIns, getCheckInStats } = require('../controllers/checkinController');
const { auth } = require('../middleware/auth');

router.post('/', auth, createCheckIn);
router.get('/', auth, getCheckIns);
router.get('/stats', auth, getCheckInStats);

module.exports = router;
