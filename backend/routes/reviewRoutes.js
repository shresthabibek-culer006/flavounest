const express = require('express');
const router = express.Router();
const { addReview, getRecipeReviews, deleteReview } = require('../controllers/reviewController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, addReview);
router.get('/:recipeId', getRecipeReviews);
router.delete('/:id', protect, deleteReview);

module.exports = router;