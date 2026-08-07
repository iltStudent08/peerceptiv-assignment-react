import type { ReactNode } from 'react'
import { NavLink } from 'react-router-dom'

interface LayoutProps {
  children: ReactNode
}

const getNavLinkClassName = ({ isActive }: { isActive: boolean }) =>
  isActive ? 'nav-link active' : 'nav-link'

export function Layout({ children }: LayoutProps) {
  return (
    <div className="app-shell">
      <header>
        <h1>Recipe Manager</h1>
        <nav aria-label="Main navigation">
          <NavLink className={getNavLinkClassName} to="/">
            Recipes
          </NavLink>
          <NavLink className={getNavLinkClassName} to="/add">
            Add Recipe
          </NavLink>
        </nav>
      </header>
      <main>{children}</main>
    </div>
  )
}
