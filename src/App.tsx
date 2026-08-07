import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { AddRecipePage } from './pages/AddRecipePage'
import { HomePage } from './pages/HomePage'
import { RecipeDetailPage } from './pages/RecipeDetailPage'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/add" element={<AddRecipePage />} />
        <Route path="/recipes/:id" element={<RecipeDetailPage />} />
      </Routes>
    </Layout>
  )
}

export default App
