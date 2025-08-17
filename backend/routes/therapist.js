const express = require('express');
const router = express.Router();
const { getTherapists, getTherapist, bookSession, getTherapistProfile } = require('../controllers/therapistController');
const { auth, isTherapist } = require('../middleware/auth');

router.get('/', getTherapists);
router.get('/:id', getTherapist);
router.post('/:id/book', auth, bookSession);
router.get('/profile/me', auth, isTherapist, getTherapistProfile);

module.exports = router;
