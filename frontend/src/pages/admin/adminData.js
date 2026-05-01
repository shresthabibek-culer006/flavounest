export const admin = {
  name: 'Admin User',
  totalUsers: 12450,
  totalRecipes: 8920,
  pendingReports: 86,
  activeChefs: 1240,
}

export const users = [
  { id: 1, name: 'Sarah Johnson', email: 'sarah@email.com', role: 'Chef', joined: 'Jan 12, 2026', status: 'Active' },
  { id: 2, name: 'Marco Rossi', email: 'marco@email.com', role: 'Chef', joined: 'Jan 15, 2026', status: 'Active' },
  { id: 3, name: 'James Thompson', email: 'james@email.com', role: 'User', joined: 'Feb 01, 2026', status: 'Banned' },
  { id: 4, name: 'Amara Osei', email: 'amara@email.com', role: 'Chef', joined: 'Feb 10, 2026', status: 'Active' },
]

export const recipes = [
  {
    id: 'charred-broccolini-pasta',
    title: 'Charred Broccolini Pasta',
    chef: 'Marco Rossi',
    category: 'Italian',
    date: 'Jan 15, 2026',
    views: 4170,
    status: 'Published',
    image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=900&q=80',
  },
  {
    id: 'teriyaki-salmon-bowl',
    title: 'Teriyaki Salmon Bowl',
    chef: 'Yuki Tanaka',
    category: 'Asian',
    date: 'Jan 17, 2026',
    views: 3140,
    status: 'Published',
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=900&q=80',
  },
  {
    id: 'beef-tacos-al-pastor',
    title: 'Beef Tacos Al Pastor',
    chef: 'Carlos Mendez',
    category: 'Mexican',
    date: 'Jan 21, 2026',
    views: 2820,
    status: 'Published',
    image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=900&q=80',
  },
  {
    id: 'eggplant-mushroom-lasagna',
    title: 'Eggplant Mushroom Lasagna',
    chef: 'Amara Osei',
    category: 'Vegan',
    date: 'Feb 01, 2026',
    views: 1780,
    status: 'Draft',
    image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=900&q=80',
  },
]
