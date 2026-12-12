import { Outlet } from 'react-router-dom'
import Footer from './Footer.jsx'
import Header from './Header.jsx'

function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-100 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <Header />
      <main className="flex-1 px-4 py-12 sm:px-6"><Outlet /></main>
      <Footer />
    </div>
  )
}

export default Layout
