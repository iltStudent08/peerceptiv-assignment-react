import { createContext, useContext, useState } from 'react'
import type { ReactNode } from 'react'
import type { Recipe } from '../types/recipe'

interface NewRecipe {
  name: string
  description: string
  ingredients: string[]
  authorEmail: string
}

interface RecipeContextValue {
  userRecipes: Recipe[]
  favorites: string[]
  addRecipe: (recipe: NewRecipe) => Recipe
  toggleFavorite: (id: string) => void
  isFavorite: (id: string) => boolean
}

const RecipeContext = createContext<RecipeContextValue | undefined>(undefined)

const createRecipeId = () => {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID()
  }

  return `recipe-${Date.now()}`
}

export function RecipeProvider({ children }: { children: ReactNode }) {
  const [userRecipes, setUserRecipes] = useState<Recipe[]>([])
  const [favorites, setFavorites] = useState<string[]>([])

  const addRecipe = (recipe: NewRecipe) => {
    const nextRecipe: Recipe = {
      id: createRecipeId(),
      ...recipe,
    }

    setUserRecipes((currentRecipes) => [...currentRecipes, nextRecipe])

    return nextRecipe
  }

  const toggleFavorite = (id: string) => {
    setFavorites((currentFavorites) =>
      currentFavorites.includes(id)
        ? currentFavorites.filter((favoriteId) => favoriteId !== id)
        : [...currentFavorites, id],
    )
  }

  const isFavorite = (id: string) => favorites.includes(id)

  return (
    <RecipeContext.Provider
      value={{ userRecipes, favorites, addRecipe, toggleFavorite, isFavorite }}
    >
      {children}
    </RecipeContext.Provider>
  )
}

export function useRecipeContext() {
  const context = useContext(RecipeContext)

  if (!context) {
    throw new Error('useRecipeContext must be used within a RecipeProvider')
  }

  return context
}
