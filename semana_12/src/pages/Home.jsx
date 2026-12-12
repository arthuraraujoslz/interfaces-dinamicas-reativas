import { Link } from 'react-router-dom'

function Home() {
  return (
    <section className="mx-auto max-w-4xl rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 to-indigo-950 p-8 shadow-2xl shadow-slate-950/40 sm:p-12">
      <p className="text-sm font-semibold uppercase tracking-[0.22em] text-indigo-300">Entregável 5</p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-6xl">Navegação sem recarregar a página.</h1>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">Esta SPA usa um único layout, uma fonte única de dados e rotas dinâmicas para mostrar conteúdos diferentes de forma instantânea.</p>
      <Link className="mt-8 inline-flex rounded-lg bg-indigo-500 px-5 py-3 font-semibold text-white transition hover:bg-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:ring-offset-2 focus:ring-offset-indigo-950" to="/listagem">
        Explorar a listagem
      </Link>
    </section>
  )
}

export default Home
