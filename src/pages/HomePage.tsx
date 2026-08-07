import { RecipeCard } from '../components/RecipeCard'
import { useRecipeContext } from '../context/RecipeContext'
import { useRecipes } from '../hooks/useRecipes'

export function HomePage() {
  const { recipes, loading, error } = useRecipes()
  const { userRecipes, isFavorite, toggleFavorite } = useRecipeContext()

  if (loading) {
    return <p role="status">Loading recipes…</p>
  }

  if (error) {
    return <p role="alert">{error}</p>
  }

  const allRecipes = [...recipes, ...userRecipes]

  if (!allRecipes.length) {
    return <p>No recipes available right now.</p>
  }

  return (
    <section aria-label="Recipe list" className="grid">
      {allRecipes.map((recipe) => (
        <RecipeCard
          key={recipe.id}
          recipe={recipe}
          isFavorite={isFavorite(recipe.id)}
          onToggleFavorite={toggleFavorite}
        />
      ))}
    </section>
  )
}
