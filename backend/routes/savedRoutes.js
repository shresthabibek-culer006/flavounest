const express = require('express');
const router = express.Router();
const { saveRecipe, getSavedRecipes, removeSavedRecipe } = require('../controllers/savedController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, saveRecipe);
router.get('/', protect, getSavedRecipes);
router.delete('/:recipeId', protect, removeSavedRecipe);

module.exports = router;