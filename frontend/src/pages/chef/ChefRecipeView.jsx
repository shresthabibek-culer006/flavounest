import { Link, useParams } from 'react-router-dom'
import { useRecipesData } from '../../hooks/useRecipesData'
import ChefLayout from './ChefLayout'

export default function ChefRecipeView() {
  const { recipeId } = useParams()
  const { recipes } = useRecipesData()
  const chefRecipes = recipes
  const recipe = chefRecipes.find((item) => item.id === recipeId) ?? chefRecipes[0]

  return (
    <ChefLayout
      title="View Recipe"
      subtitle="Recipe details in chef preview mode."
      action={
        <Link to="/chef/manage-recipes">
          <button className="chef-btn chef-btn-outline">Back to List</button>
        </Link>
      }
    >
      <section className="chef-card" style={{ overflow: 'hidden' }}>
        <img
          src={recipe.image}
          alt={recipe.title}
          style={{ width: '100%', height: 330, objectFit: 'cover' }}
        />
        <div style={{ padding: 18 }}>
          <h2 className="chef-heading-md">{recipe.title}</h2>
          <div style={{ display: 'flex', gap: 10, marginTop: 10, flexWrap: 'wrap' }}>
            <span className="chef-badge green">{recipe.category}</span>
            <span className="chef-badge red">{recipe.status === 'published' ? 'Published' : 'Draft'}</span>
            <span className="chef-badge green">{recipe.timeLabel}</span>
          </div>
          <p style={{ marginTop: 14 }}>
            This chef preview uses real Unsplash food photography and your portal design system colors.
          </p>
        </div>
      </section>
    </ChefLayout>
  )
}
