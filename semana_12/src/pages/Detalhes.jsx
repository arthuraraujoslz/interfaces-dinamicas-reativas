import { Link, useParams } from 'react-router-dom'
import { ITENS } from '../data/itens.js'

function Detalhes() {
  const { id } = useParams()
  const item = ITENS.find((itemAtual) => itemAtual.id === id)

  if (!item) {
    return (
      <section className="mx-auto max-w-2xl rounded-2xl border border-rose-500/30 bg-rose-500/10 p-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-rose-200">Item não encontrado</p>
        <h1 className="mt-3 text-3xl font-bold text-white">O id “{id}” não existe.</h1>
        <Link className="mt-6 inline-flex rounded-lg bg-slate-800 px-4 py-2.5 font-semibold text-white transition hover:bg-slate-700" to="/listagem">Voltar para a listagem</Link>
      </section>
    )
  }

  return (
    <article className="mx-auto max-w-3xl rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-xl shadow-slate-950/30 sm:p-10">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-300">Rota dinâmica</p>
      <p className="mt-4 text-sm text-slate-400">ID capturado da URL: <code className="rounded bg-slate-800 px-2 py-1 text-indigo-200">{id}</code></p>
      <span className="mt-5 inline-flex rounded-full bg-indigo-500/15 px-3 py-1 text-sm font-semibold text-indigo-200 ring-1 ring-inset ring-indigo-400/30">{item.categoria}</span>
      <h1 className="mt-4 text-4xl font-bold tracking-tight text-white">{item.titulo}</h1>
      <p className="mt-4 text-lg leading-8 text-slate-300">{item.descricao}</p>
      <h2 className="mt-8 text-xl font-bold text-white">Detalhes</h2>
      <ul className="mt-4 space-y-3">
        {item.detalhes.map((detalhe) => <li key={detalhe} className="rounded-lg bg-slate-950 p-4 leading-7 text-slate-300">{detalhe}</li>)}
      </ul>
      <Link className="mt-8 inline-flex rounded-lg bg-indigo-500 px-4 py-2.5 font-semibold text-white transition hover:bg-indigo-400" to="/listagem">Voltar para a listagem</Link>
    </article>
  )
}

export default Detalhes
