import { Outlet } from 'react-router-dom'
import NavBar from './NavBar.jsx'

function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-slate-100">
      <NavBar />
      <main className="flex-1 px-4 py-12 sm:px-6">
        <Outlet />
      </main>
      <footer className="border-t border-slate-800 px-4 py-6 text-center text-sm text-slate-400 sm:px-6">
        Entregável 5 · React Router e SPA
      </footer>
    </div>
  )
}

export default Layout
