export const chef = {
  name: 'Chef Marco Rossi',
  shortName: 'Marco Rossi',
  role: 'Italian Cuisine Specialist',
  location: 'Naples, Italy',
  followers: 1240,
  totalRecipes: 48,
  totalViews: '24.8k',
  totalReviews: 312,
  joined: '2022',
  about:
    'Passionate Italian chef with 12+ years of experience blending traditional and modern Italian cuisine.',
}

export const chefRecipes = [
  {
    id: 'classic-margherita-pizza',
    title: 'Classic Margherita Pizza',
    category: 'Italian',
    status: 'Published',
    prepTime: '25 min',
    date: 'Jan 15, 2026',
    views: 5200,
    price: 4.5,
    image:
      'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=1200&q=80',
  },
  {
    id: 'creamy-pasta-carbonara',
    title: 'Creamy Pasta Carbonara',
    category: 'Italian',
    status: 'Published',
    prepTime: '30 min',
    date: 'Jan 20, 2026',
    views: 6700,
    price: 5,
    image:
      'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=1200&q=80',
  },
  {
    id: 'garlic-herb-focaccia',
    title: 'Garlic Herb Focaccia',
    category: 'Breads',
    status: 'Draft',
    prepTime: '40 min',
    date: 'Feb 01, 2026',
    views: 830,
    price: 3.8,
    image:
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1200&q=80',
  },
  {
    id: 'tiramisu-dessert',
    title: 'Tiramisu Dessert',
    category: 'Desserts',
    status: 'Published',
    prepTime: '35 min',
    date: 'Feb 10, 2026',
    views: 2100,
    price: 3.1,
    image:
      'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=1200&q=80',
  },
  {
    id: 'mediterranean-salmon',
    title: 'Mediterranean Salmon',
    category: 'Seafood',
    status: 'Archived',
    prepTime: '28 min',
    date: 'Feb 18, 2026',
    views: 1450,
    price: 4.8,
    image:
      'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=1200&q=80',
  },
]

export const quickActions = [
  { label: 'Add New Recipe', to: '/chef/add-recipe' },
  { label: 'Manage Recipes', to: '/chef/manage-recipes' },
  { label: 'View Profile', to: '/chef/profile' },
]
