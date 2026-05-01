import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useRecipesData } from '../../hooks/useRecipesData'
import ChefLayout from './ChefLayout'

export default function ChefAddRecipe() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { addRecipe } = useRecipesData()
  const [form, setForm] = useState({
    title: 'Classic Margherita Pizza',
    category: 'Italian',
    difficulty: 'Easy',
    prepTime: '30 min',
    image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=1200&q=80',
    status: 'Published',
    ingredients: '250g flour\n2 cups tomato sauce\n150ml olive oil\nFresh basil leaves',
    instructions: 'Step 1: Prepare ingredients.\nStep 2: Cook pasta.\nStep 3: Plate and serve.',
    description: 'Signature house recipe.',
  })

  const update = (key) => (event) => {
    setForm((prev) => ({ ...prev, [key]: event.target.value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    addRecipe(form, user)
    navigate('/chef/manage-recipes')
  }

  return (
    <ChefLayout
      title="Add New Recipe"
      subtitle="Share your next signature dish."
      action={<button className="chef-btn" onClick={handleSubmit}>Publish</button>}
    >
      <form className="chef-card" style={{ padding: 16 }} onSubmit={handleSubmit}>
        <div className="chef-grid chef-grid-2">
          <div className="chef-grid" style={{ gap: 12 }}>
            <label>
              Recipe Title
              <input className="chef-input" value={form.title} onChange={update('title')} />
            </label>
            <div className="chef-grid chef-grid-2">
              <label>
                Category
                <select className="chef-select" value={form.category} onChange={update('category')}>
                  <option>Italian</option>
                  <option>Sushi</option>
                  <option>Curry</option>
                  <option>Desserts</option>
                </select>
              </label>
              <label>
                Cuisine
                <select className="chef-select" value={form.difficulty} onChange={update('difficulty')}>
                  <option>Italian</option>
                  <option>Japanese</option>
                  <option>Indian</option>
                </select>
              </label>
            </div>
            <div className="chef-grid chef-grid-2">
              <label>
                Difficulty
                <select className="chef-select">
                  <option>Easy</option>
                  <option>Medium</option>
                  <option>Hard</option>
                </select>
              </label>
              <label>
                Prep Time
                <input className="chef-input" placeholder="e.g. 30 min" value={form.prepTime} onChange={update('prepTime')} />
              </label>
            </div>
          </div>
          <div className="chef-grid" style={{ gap: 12 }}>
            <label>
              Recipe Image URL
              <input
                className="chef-input"
                value={form.image}
                onChange={update('image')}
              />
            </label>
            <label>
              Status
              <select className="chef-select" value={form.status} onChange={update('status')}>
                <option>Published</option>
                <option>Draft</option>
              </select>
            </label>
            <label>
              Visibility
              <select className="chef-select">
                <option>Public</option>
                <option>Private</option>
              </select>
            </label>
          </div>
        </div>

        <div className="chef-grid chef-grid-2" style={{ marginTop: 12 }}>
          <label>
            Ingredients
              <textarea className="chef-textarea" rows={8} value={form.ingredients} onChange={update('ingredients')} />
          </label>
          <label>
            Instructions
            <textarea className="chef-textarea" rows={8} value={form.instructions} onChange={update('instructions')} />
          </label>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 14 }}>
          <button className="chef-btn chef-btn-outline" type="button">
            Save as Draft
          </button>
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="chef-btn chef-btn-outline" type="button">
              Preview
            </button>
            <button className="chef-btn" type="submit">
              Publish
            </button>
          </div>
        </div>
      </form>
    </ChefLayout>
  )
}
