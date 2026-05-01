const express = require('express');
const router = express.Router();
const {
  getDashboardStats,
  getAllUsers,
  deleteUser,
  blockUser,
  getAllRecipes,
  deleteRecipe
} = require('../controllers/adminController');
const { protect } = require('../middleware/authMiddleware');
const { roleMiddleware } = require('../middleware/roleMiddleware');

router.get('/dashboard', protect, roleMiddleware('admin'), getDashboardStats);
router.get('/users', protect, roleMiddleware('admin'), getAllUsers);
router.delete('/users/:id', protect, roleMiddleware('admin'), deleteUser);
router.put('/users/block/:id', protect, roleMiddleware('admin'), blockUser);
router.get('/recipes', protect, roleMiddleware('admin'), getAllRecipes);
router.delete('/recipes/:id', protect, roleMiddleware('admin'), deleteRecipe);

module.exports = router;