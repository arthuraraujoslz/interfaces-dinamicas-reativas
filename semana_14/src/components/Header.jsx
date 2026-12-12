import { useContext } from 'react'
import { NavLink } from 'react-router-dom'
import { ThemeContext } from '../contexts/ThemeContext.jsx'
import Button from './Button.jsx'

const links = [
  { to: '/', rotulo: 'Início', end: true },
  { to: '/projetos', rotulo: 'Projetos' },
  { to: '/contato', rotulo: 'Contato' },
]

function Header() {
  const { tema, alternarTema } = useContext(ThemeContext)

  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
      <nav className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6" aria-label="Navegação principal">
        <NavLink className="text-lg font-bold tracking-tight text-slate-900 dark:text-white" to="/">Arthur Araújo</NavLink>
        <div className="flex flex-wrap items-center gap-2">
          {links.map(({ to, rotulo, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) => `rounded-lg px-3 py-2 text-sm font-semibold transition ${isActive ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-500/20 dark:text-indigo-200' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'}`}
            >
              {rotulo}
            </NavLink>
          ))}
          <Button type="button" variant="secondary" onClick={alternarTema}>
            {tema === 'dark' ? 'Tema claro' : 'Tema escuro'}
          </Button>
        </div>
      </nav>
    </header>
  )
}

export default Header
