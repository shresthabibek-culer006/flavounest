const Review = require('../models/Review');
const Recipe = require('../models/Recipe');

// Add review
exports.addReview = async (req, res) => {
  try {
    const { recipeId, rating, comment } = req.body;

    const existingReview = await Review.findOne({
      user: req.user.id,
      recipe: recipeId
    });
    if (existingReview) return res.status(400).json({ message: 'You already reviewed this recipe' });

    const review = await Review.create({
      user: req.user.id,
      recipe: recipeId,
      rating,
      comment
    });

    // Update average rating
    const reviews = await Review.find({ recipe: recipeId });
    const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
    await Recipe.findByIdAndUpdate(recipeId, { averageRating: avgRating });

    const populated = await review.populate('user', 'fullName profilePhoto');
    res.status(201).json({ message: 'Review added', review: populated });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get reviews for a recipe
exports.getRecipeReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ recipe: req.params.recipeId })
      .populate('user', 'fullName profilePhoto')
      .sort({ createdAt: -1 });
    res.status(200).json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete review
exports.deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) return res.status(404).json({ message: 'Review not found' });

    if (review.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await Review.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Review deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};