import { Link } from 'react-router-dom'
import type { Recipe } from '../types/recipe'

interface RecipeCardProps {
  recipe: Recipe
  isFavorite: boolean
  onToggleFavorite: (id: string) => void
}

export function RecipeCard({ recipe, isFavorite, onToggleFavorite }: RecipeCardProps) {
  return (
    <article className="card">
      <h2>{recipe.name}</h2>
      <p>{recipe.description}</p>
      <p>
        <strong>Author:</strong> {recipe.authorEmail}
      </p>
      <div className="card-actions">
        <Link to={`/recipes/${recipe.id}`}>View details</Link>
        <button type="button" onClick={() => onToggleFavorite(recipe.id)}>
          {isFavorite ? 'Unfavorite' : 'Favorite'}
        </button>
      </div>
    </article>
  )
}
