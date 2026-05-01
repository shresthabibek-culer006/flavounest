const User = require('../models/User');
const Recipe = require('../models/Recipe');
const Review = require('../models/Review');

// Get chef dashboard stats
exports.getDashboardStats = async (req, res) => {
  try {
    const totalRecipes = await Recipe.countDocuments({ chef: req.user.id });
    const recipes = await Recipe.find({ chef: req.user.id });
    const totalViews = recipes.reduce((sum, r) => sum + r.views, 0);
    const totalReviews = await Review.countDocuments({
      recipe: { $in: recipes.map(r => r._id) }
    });

    const recentRecipes = await Recipe.find({ chef: req.user.id })
      .populate('category', 'categoryName')
      .sort({ createdAt: -1 })
      .limit(5);

    const recentReviews = await Review.find({
      recipe: { $in: recipes.map(r => r._id) }
    })
      .populate('user', 'fullName profilePhoto')
      .populate('recipe', 'title')
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({
      totalRecipes,
      totalViews,
      totalReviews,
      recentRecipes,
      recentReviews
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all chefs
exports.getAllChefs = async (req, res) => {
  try {
    const chefs = await User.find({ role: 'chef' }).select('-password');
    res.status(200).json(chefs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};