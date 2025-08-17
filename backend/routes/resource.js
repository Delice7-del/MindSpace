const express = require('express');
const router = express.Router();
const { getResources, getResource, createResource, updateResource, deleteResource } = require('../controllers/resourceController');
const { auth, isAdmin } = require('../middleware/auth');

router.get('/', getResources);
router.get('/:id', getResource);
router.post('/', auth, isAdmin, createResource);
router.put('/:id', auth, isAdmin, updateResource);
router.delete('/:id', auth, isAdmin, deleteResource);

module.exports = router;
