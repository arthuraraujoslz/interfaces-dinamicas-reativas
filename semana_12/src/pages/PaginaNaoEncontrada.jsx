import { Link } from 'react-router-dom'

function PaginaNaoEncontrada() {
  return (
    <section className="mx-auto max-w-2xl rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center shadow-xl shadow-slate-950/30">
      <p className="text-sm font-semibold uppercase tracking-[0.22em] text-amber-300">Erro 404</p>
      <h1 className="mt-3 text-3xl font-bold text-white">Página não encontrada</h1>
      <p className="mt-3 text-slate-400">O endereço informado não corresponde a nenhuma rota desta aplicação.</p>
      <Link className="mt-6 inline-flex rounded-lg bg-indigo-500 px-4 py-2.5 font-semibold text-white transition hover:bg-indigo-400" to="/">Voltar para a Home</Link>
    </section>
  )
}

export default PaginaNaoEncontrada
