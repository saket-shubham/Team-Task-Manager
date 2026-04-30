const express = require('express');
const { getUsers } = require('../controllers/userController');
const { requireAuth, requireAdmin } = require('../middleware/authMiddleware');
const router = express.Router();

router.use(requireAuth);
router.get('/', requireAdmin, getUsers);

module.exports = router;
