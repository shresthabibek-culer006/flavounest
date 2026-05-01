import { Routes, Route, Navigate } from 'react-router-dom'
import Register from './pages/auth/Register'
import Login from './pages/auth/Login'
import Home from './pages/user/Home'
import UserHome from './pages/user/UserHome'
import Recipes from './pages/user/Recipes'
import RecipeDetail from './pages/user/RecipeDetail'
import SavedRecipes from './pages/user/SavedRecipes'
import Chefs from './pages/user/Chefs'
import UserProfile from './pages/user/UserProfile'
import ChefDashboard from './pages/chef/ChefDashboard'
import ChefManageRecipes from './pages/chef/ChefManageRecipes'
import ChefAddRecipe from './pages/chef/ChefAddRecipe'
import ChefProfile from './pages/chef/ChefProfile'
import ChefRecipeView from './pages/chef/ChefRecipeView'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminManageRecipes from './pages/admin/AdminManageRecipes'
import AdminManageUsers from './pages/admin/AdminManageUsers'
import AdminProfile from './pages/admin/AdminProfile'
import { useAuth } from './context/AuthContext'

function App() {
  const { token, user } = useAuth()
  const isAdmin = user?.role === 'admin'
  const isChef = user?.role === 'chef'
  const isUser = user?.role === 'user'
  const defaultPath = isAdmin ? '/admin/dashboard' : isChef ? '/chef/dashboard' : '/home'

  return (
    <Routes>
      <Route path="/" element={token ? <Navigate to={defaultPath} replace /> : <Home />} />
      <Route path="/home" element={token && isUser ? <UserHome /> : <Navigate to={token ? defaultPath : '/'} replace />} />
      <Route path="/recipes" element={token && isUser ? <Recipes /> : <Navigate to={token ? defaultPath : '/'} replace />} />
      <Route path="/recipes/:recipeId" element={token && isUser ? <RecipeDetail /> : <Navigate to={token ? defaultPath : '/'} replace />} />
      <Route path="/saved" element={token && isUser ? <SavedRecipes /> : <Navigate to={token ? defaultPath : '/'} replace />} />
      <Route path="/chefs" element={token && isUser ? <Chefs /> : <Navigate to={token ? defaultPath : '/'} replace />} />
      <Route path="/profile" element={token && isUser ? <UserProfile /> : <Navigate to={token ? defaultPath : '/'} replace />} />
      <Route path="/chef" element={token && isChef ? <Navigate to="/chef/dashboard" replace /> : <Navigate to={token ? defaultPath : '/'} replace />} />
      <Route path="/chef/dashboard" element={token && isChef ? <ChefDashboard /> : <Navigate to={token ? defaultPath : '/'} replace />} />
      <Route path="/chef/manage-recipes" element={token && isChef ? <ChefManageRecipes /> : <Navigate to={token ? defaultPath : '/'} replace />} />
      <Route path="/chef/add-recipe" element={token && isChef ? <ChefAddRecipe /> : <Navigate to={token ? defaultPath : '/'} replace />} />
      <Route path="/chef/profile" element={token && isChef ? <ChefProfile /> : <Navigate to={token ? defaultPath : '/'} replace />} />
      <Route path="/chef/recipes/:recipeId" element={token && isChef ? <ChefRecipeView /> : <Navigate to={token ? defaultPath : '/'} replace />} />
      <Route path="/admin" element={token && isAdmin ? <Navigate to="/admin/dashboard" replace /> : <Navigate to={token ? defaultPath : '/'} replace />} />
      <Route path="/admin/dashboard" element={token && isAdmin ? <AdminDashboard /> : <Navigate to={token ? defaultPath : '/'} replace />} />
      <Route path="/admin/manage-recipes" element={token && isAdmin ? <AdminManageRecipes /> : <Navigate to={token ? defaultPath : '/'} replace />} />
      <Route path="/admin/manage-users" element={token && isAdmin ? <AdminManageUsers /> : <Navigate to={token ? defaultPath : '/'} replace />} />
      <Route path="/admin/profile" element={token && isAdmin ? <AdminProfile /> : <Navigate to={token ? defaultPath : '/'} replace />} />
      <Route path="/register" element={token ? <Navigate to={defaultPath} replace /> : <Register />} />
      <Route path="/login" element={token ? <Navigate to={defaultPath} replace /> : <Login />} />
    </Routes>
  )
}

export default App