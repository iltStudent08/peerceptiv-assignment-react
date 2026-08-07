import { useEffect, useState } from 'react'
import type { Recipe } from '../types/recipe'

interface UseRecipesResult {
  recipes: Recipe[]
  loading: boolean
  error: string | null
}

export function useRecipes(): UseRecipesResult {
  const [recipes, setRecipes] = useState<Recipe[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    async function fetchRecipes() {
      setLoading(true)
      setError(null)

      try {
        const response = await fetch('/recipes.json', { signal: controller.signal })

        if (!response.ok) {
          throw new Error('Could not load recipes.')
        }

        const result = (await response.json()) as Recipe[]
        setRecipes(result)
      } catch (caughtError) {
        if (caughtError instanceof Error && caughtError.name !== 'AbortError') {
          setError(caughtError.message)
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchRecipes()

    return () => {
      controller.abort()
    }
  }, [])

  return { recipes, loading, error }
}
