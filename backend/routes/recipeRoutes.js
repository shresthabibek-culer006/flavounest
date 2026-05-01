const express = require('express');
const router = express.Router();
const {
  getAllRecipes,
  getRecipeById,
  createRecipe,
  updateRecipe,
  deleteRecipe,
  getChefRecipes
} = require('../controllers/recipeController');
const { protect } = require('../middleware/authMiddleware');
const { roleMiddleware } = require('../middleware/roleMiddleware');

router.get('/', getAllRecipes);
router.get('/my-recipes', protect, roleMiddleware('chef'), getChefRecipes);
router.get('/search', getAllRecipes);
router.get('/:id', getRecipeById);
router.post('/', protect, roleMiddleware('chef', 'admin'), createRecipe);
router.put('/:id', protect, roleMiddleware('chef', 'admin'), updateRecipe);
router.delete('/:id', protect, roleMiddleware('chef', 'admin'), deleteRecipe);

module.exports = router;