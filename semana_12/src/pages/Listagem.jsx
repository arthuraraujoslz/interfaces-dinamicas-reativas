import { Link } from 'react-router-dom'
import { ITENS } from '../data/itens.js'

function Listagem() {
  return (
    <section className="mx-auto max-w-6xl">
      <p className="text-sm font-semibold uppercase tracking-[0.22em] text-indigo-300">Fonte única de dados</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight text-white">Listagem de conceitos</h1>
      <p className="mt-3 max-w-2xl text-slate-400">Cada card é criado a partir do mesmo array usado pela página de detalhes.</p>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {ITENS.map((item) => (
          <article key={item.id} className="flex flex-col rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl shadow-slate-950/20">
            <span className="w-fit rounded-full bg-indigo-500/15 px-2.5 py-1 text-xs font-semibold text-indigo-200 ring-1 ring-inset ring-indigo-400/30">{item.categoria}</span>
            <h2 className="mt-4 text-xl font-bold text-white">{item.titulo}</h2>
            <p className="mt-3 flex-1 leading-7 text-slate-400">{item.descricao}</p>
            <Link className="mt-6 font-semibold text-indigo-300 transition hover:text-indigo-200" to={`/item/${item.id}`}>
              Ver detalhes
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Listagem
