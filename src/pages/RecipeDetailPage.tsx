import { useParams } from 'react-router-dom'
import { useRecipeContext } from '../context/RecipeContext'
import { useRecipes } from '../hooks/useRecipes'

export function RecipeDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { recipes, loading, error } = useRecipes()
  const { userRecipes } = useRecipeContext()

  if (loading) {
    return <p role="status">Loading recipe…</p>
  }

  if (error) {
    return <p role="alert">{error}</p>
  }

  const recipe = [...recipes, ...userRecipes].find((item) => item.id === id)

  if (!recipe) {
    return <p>Recipe not found.</p>
  }

  return (
    <article>
      <h2>{recipe.name}</h2>
      <p>{recipe.description}</p>
      <p>
        <strong>Author email:</strong> {recipe.authorEmail}
      </p>
      <h3>Ingredients</h3>
      <ul>
        {recipe.ingredients.map((ingredient) => (
          <li key={ingredient}>{ingredient}</li>
        ))}
      </ul>
    </article>
  )
}
