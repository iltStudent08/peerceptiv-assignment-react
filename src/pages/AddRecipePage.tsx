import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useRecipeContext } from '../context/RecipeContext'

interface RecipeFormValues {
  name: string
  description: string
  ingredients: string
  authorEmail: string
}

interface RecipeFormErrors {
  name?: string
  description?: string
  ingredients?: string
  authorEmail?: string
}

const defaultFormValues: RecipeFormValues = {
  name: '',
  description: '',
  ingredients: '',
  authorEmail: '',
}

const isValidEmail = (value: string) => /\S+@\S+\.\S+/.test(value)

export function AddRecipePage() {
  const navigate = useNavigate()
  const { addRecipe } = useRecipeContext()
  const [values, setValues] = useState(defaultFormValues)
  const [errors, setErrors] = useState<RecipeFormErrors>({})

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target

    setValues((currentValues) => ({
      ...currentValues,
      [name]: value,
    }))
  }

  const validate = () => {
    const nextErrors: RecipeFormErrors = {}

    if (!values.name.trim()) {
      nextErrors.name = 'Recipe name is required.'
    }

    if (!values.description.trim()) {
      nextErrors.description = 'Description is required.'
    }

    if (!values.ingredients.trim()) {
      nextErrors.ingredients = 'At least one ingredient is required.'
    }

    if (!values.authorEmail.trim()) {
      nextErrors.authorEmail = 'Email is required.'
    } else if (!isValidEmail(values.authorEmail)) {
      nextErrors.authorEmail = 'Enter a valid email address.'
    }

    setErrors(nextErrors)

    return !Object.keys(nextErrors).length
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!validate()) {
      return
    }

    const newRecipe = addRecipe({
      name: values.name.trim(),
      description: values.description.trim(),
      authorEmail: values.authorEmail.trim(),
      ingredients: values.ingredients
        .split(',')
        .map((ingredient) => ingredient.trim())
        .filter(Boolean),
    })

    setValues(defaultFormValues)
    navigate(`/recipes/${newRecipe.id}`)
  }

  return (
    <section>
      <h2>Add Recipe</h2>
      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor="name">Recipe name</label>
        <input id="name" name="name" value={values.name} onChange={handleChange} />
        {errors.name ? <p role="alert">{errors.name}</p> : null}

        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={values.description}
          onChange={handleChange}
        />
        {errors.description ? <p role="alert">{errors.description}</p> : null}

        <label htmlFor="ingredients">Ingredients (comma separated)</label>
        <input
          id="ingredients"
          name="ingredients"
          value={values.ingredients}
          onChange={handleChange}
        />
        {errors.ingredients ? <p role="alert">{errors.ingredients}</p> : null}

        <label htmlFor="authorEmail">Author email</label>
        <input
          id="authorEmail"
          name="authorEmail"
          type="email"
          value={values.authorEmail}
          onChange={handleChange}
        />
        {errors.authorEmail ? <p role="alert">{errors.authorEmail}</p> : null}

        <button type="submit">Save recipe</button>
      </form>
    </section>
  )
}
