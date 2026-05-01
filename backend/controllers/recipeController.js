const Recipe = require('../models/Recipe');
const Category = require('../models/Category');

// Get all recipes
exports.getAllRecipes = async (req, res) => {
  try {
    const { category, difficulty, search } = req.query;
    let filter = { status: 'published' };

    if (category) filter.category = category;
    if (difficulty) filter.difficulty = difficulty;
    if (search) filter.title = { $regex: search, $options: 'i' };

    const recipes = await Recipe.find(filter)
      .populate('chef', 'fullName profilePhoto')
      .populate('category', 'categoryName')
      .sort({ createdAt: -1 });

    res.status(200).json(recipes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single recipe
exports.getRecipeById = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id)
      .populate('chef', 'fullName profilePhoto bio')
      .populate('category', 'categoryName');

    if (!recipe) return res.status(404).json({ message: 'Recipe not found' });

    recipe.views += 1;
    await recipe.save();

    res.status(200).json(recipe);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create recipe
exports.createRecipe = async (req, res) => {
  try {
    const { title, description, ingredients, instructions, prepTime, cookingTime, difficulty, category, status, image } = req.body;

    const recipe = await Recipe.create({
      title, description, ingredients, instructions,
      prepTime, cookingTime, difficulty, category,
      status, image, chef: req.user.id
    });

    await Category.findByIdAndUpdate(category, { $inc: { totalRecipes: 1 } });

    res.status(201).json({ message: 'Recipe created successfully', recipe });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update recipe
exports.updateRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ message: 'Recipe not found' });

    if (recipe.chef.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const updated = await Recipe.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json({ message: 'Recipe updated', recipe: updated });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete recipe
exports.deleteRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ message: 'Recipe not found' });

    if (recipe.chef.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await Recipe.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Recipe deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get chef recipes
exports.getChefRecipes = async (req, res) => {
  try {
    const recipes = await Recipe.find({ chef: req.user.id })
      .populate('category', 'categoryName')
      .sort({ createdAt: -1 });
    res.status(200).json(recipes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};