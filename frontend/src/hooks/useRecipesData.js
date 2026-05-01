import { useCallback, useMemo } from 'react'
import { recipes as seedRecipes } from '../data/recipes'

const STORAGE_KEY = 'flavournest_dynamic_recipes'

function normalizeSeedRecipe(recipe) {
  return {
    id: recipe.id,
    title: recipe.title,
    chefName: recipe.chef,
    createdBy: null,
    category: recipe.cuisine || 'General',
    difficulty: recipe.difficulty || 'Easy',
    prepTimeMinutes: Number.parseInt(recipe.time, 10) || 30,
    cookingTimeMinutes: 20,
    timeLabel: recipe.time || '30 min',
    dateLabel: 'Jan 01, 2026',
    views: Math.floor(Math.random() * 4000) + 600,
    price: Number((Math.random() * 4 + 2).toFixed(2)),
    status: 'published',
    image: recipe.image,
    description: recipe.instructions?.[0] || 'Delicious recipe.',
    ingredients: recipe.ingredients || [],
    instructions: Array.isArray(recipe.instructions) ? recipe.instructions.join('\n') : recipe.instructions || '',
  }
}

function readDynamicRecipes() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function writeDynamicRecipes(recipes) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(recipes))
}

export function useRecipesData() {
  const recipes = useMemo(() => {
    const seed = seedRecipes.map(normalizeSeedRecipe)
    const dynamic = readDynamicRecipes()
    return [...dynamic, ...seed]
  }, [])

  const addRecipe = useCallback((recipeInput, author) => {
    const dynamic = readDynamicRecipes()
    const title = recipeInput.title?.trim() || 'Untitled Recipe'
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-')
    const id = `${slug}-${Date.now()}`
    const created = {
      id,
      title,
      chefName: author?.fullName || 'Chef',
      createdBy: author?.id || null,
      category: recipeInput.category || 'General',
      difficulty: recipeInput.difficulty || 'Easy',
      prepTimeMinutes: Number.parseInt(recipeInput.prepTime, 10) || 30,
      cookingTimeMinutes: 20,
      timeLabel: recipeInput.prepTime || '30 min',
      dateLabel: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      views: 0,
      price: 4.5,
      status: recipeInput.status?.toLowerCase() === 'draft' ? 'draft' : 'published',
      image: recipeInput.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1200&q=80',
      description: recipeInput.description || 'Freshly created recipe.',
      ingredients: recipeInput.ingredients
        .split('\n')
        .map((x) => x.trim())
        .filter(Boolean),
      instructions: recipeInput.instructions || '',
    }
    writeDynamicRecipes([created, ...dynamic])
    return created
  }, [])

  return { recipes, addRecipe }
}
