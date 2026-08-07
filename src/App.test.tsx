import { cleanup, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'
import { RecipeProvider } from './context/RecipeContext'

const fetchMock = vi.fn()

function renderApp(initialEntries: string[]) {
  return render(
    <RecipeProvider>
      <MemoryRouter initialEntries={initialEntries}>
        <App />
      </MemoryRouter>
    </RecipeProvider>,
  )
}

describe('Recipe app', () => {
  beforeEach(() => {
    fetchMock.mockReset()
    vi.stubGlobal('fetch', fetchMock)
  })

  afterEach(() => {
    cleanup()
  })

  afterAll(() => {
    vi.unstubAllGlobals()
  })

  it('renders fetched recipes on the home route', async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => [
        {
          id: 'seed-1',
          name: 'Test Soup',
          description: 'Warm and easy',
          ingredients: ['Water'],
          authorEmail: 'tester@example.com',
        },
      ],
    })

    renderApp(['/'])

    expect(screen.getByRole('status')).toHaveTextContent('Loading recipes')
    expect(await screen.findByRole('heading', { name: 'Test Soup' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'View details' })).toBeInTheDocument()
  })

  it('shows validation errors for empty form submission', async () => {
    fetchMock.mockResolvedValue({ ok: true, json: async () => [] })

    renderApp(['/add'])

    await userEvent.click(screen.getByRole('button', { name: 'Save recipe' }))

    expect(await screen.findByText('Recipe name is required.')).toBeInTheDocument()
    expect(screen.getByText('Description is required.')).toBeInTheDocument()
    expect(screen.getByText('At least one ingredient is required.')).toBeInTheDocument()
    expect(screen.getByText('Email is required.')).toBeInTheDocument()
  })

  it('creates a recipe and navigates to its detail page', async () => {
    fetchMock.mockResolvedValue({ ok: true, json: async () => [] })

    renderApp(['/add'])

    await userEvent.type(screen.getByLabelText('Recipe name'), 'Berry Parfait')
    await userEvent.type(screen.getByLabelText('Description'), 'Layered yogurt and fruit')
    await userEvent.type(screen.getByLabelText('Ingredients (comma separated)'), 'Yogurt, Berries')
    await userEvent.type(screen.getByLabelText('Author email'), 'cook@example.com')

    await userEvent.click(screen.getByRole('button', { name: 'Save recipe' }))

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Berry Parfait' })).toBeInTheDocument()
    })
    expect(screen.getByText('Yogurt')).toBeInTheDocument()
    expect(screen.getByText('Berries')).toBeInTheDocument()
  })
})
