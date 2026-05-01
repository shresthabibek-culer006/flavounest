const SavedRecipe = require('../models/SavedRecipe');

// Save recipe
exports.saveRecipe = async (req, res) => {
  try {
    const { recipeId } = req.body;

    const existing = await SavedRecipe.findOne({
      user: req.user.id,
      recipe: recipeId
    });
    if (existing) return res.status(400).json({ message: 'Recipe already saved' });

    const saved = await SavedRecipe.create({
      user: req.user.id,
      recipe: recipeId
    });

    res.status(201).json({ message: 'Recipe saved', saved });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get saved recipes
exports.getSavedRecipes = async (req, res) => {
  try {
    const saved = await SavedRecipe.find({ user: req.user.id })
      .populate({
        path: 'recipe',
        populate: [
          { path: 'chef', select: 'fullName profilePhoto' },
          { path: 'category', select: 'categoryName' }
        ]
      })
      .sort({ createdAt: -1 });

    res.status(200).json(saved);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Remove saved recipe
exports.removeSavedRecipe = async (req, res) => {
  try {
    await SavedRecipe.findOneAndDelete({
      user: req.user.id,
      recipe: req.params.recipeId
    });
    res.status(200).json({ message: 'Recipe removed from saved' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};