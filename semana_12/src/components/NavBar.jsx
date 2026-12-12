import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', rotulo: 'Home', end: true },
  { to: '/listagem', rotulo: 'Listagem' },
]

function NavBar() {
  return (
    <nav className="sticky top-0 z-10 border-b border-slate-800 bg-slate-950/95 backdrop-blur" aria-label="Navegação principal">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <NavLink className="font-bold tracking-tight text-white" to="/">Semana 12</NavLink>
        <div className="flex gap-2">
          {links.map(({ to, rotulo, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) => `rounded-lg px-3 py-2 text-sm font-semibold transition ${isActive ? 'bg-indigo-500 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'}`}
            >
              {rotulo}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  )
}

export default NavBar
