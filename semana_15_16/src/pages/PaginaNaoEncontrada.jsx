import { Link } from 'react-router-dom'

function PaginaNaoEncontrada() {
  return (
    <section className="mx-auto max-w-2xl rounded-3xl border border-amber-300 bg-amber-50 p-8 text-center shadow-xl shadow-amber-100/50 dark:border-amber-500/30 dark:bg-amber-500/10 dark:shadow-none">
      <p className="text-sm font-semibold uppercase tracking-[0.22em] text-amber-700 dark:text-amber-300">Erro 404</p>
      <h1 className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">Página não encontrada</h1>
      <p className="mt-3 leading-7 text-slate-700 dark:text-slate-300">O endereço acessado não corresponde a uma página disponível neste portfólio.</p>
      <Link className="mt-6 inline-flex rounded-lg bg-indigo-600 px-4 py-2.5 font-semibold text-white transition hover:bg-indigo-500" to="/">Voltar ao início</Link>
    </section>
  )
}

export default PaginaNaoEncontrada
