const express = require('express');
const router = express.Router();
const { getDashboardStats, getAllChefs } = require('../controllers/chefController');
const { protect } = require('../middleware/authMiddleware');
const { roleMiddleware } = require('../middleware/roleMiddleware');

router.get('/dashboard', protect, roleMiddleware('chef'), getDashboardStats);
router.get('/', getAllChefs);

module.exports = router;