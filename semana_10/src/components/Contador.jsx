import { useState } from 'react'

const botoes = [
  { rotulo: '-1', acao: 'diminuir', classe: 'bg-slate-700 hover:bg-slate-600' },
  { rotulo: 'Zerar', acao: 'zerar', classe: 'bg-rose-600 hover:bg-rose-500' },
  { rotulo: '+1', acao: 'aumentar', classe: 'bg-indigo-600 hover:bg-indigo-500' },
]

function Contador() {
  const [valor, setValor] = useState(0)

  const acoes = {
    diminuir: () => setValor(valor - 1),
    zerar: () => setValor(0),
    aumentar: () => setValor(valor + 1),
  }

  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl shadow-slate-950/30">
      <p className="text-sm font-semibold uppercase tracking-widest text-indigo-300">useState em ação</p>
      <h2 className="mt-2 text-2xl font-bold text-white">Contador</h2>
      <p className="mt-2 text-slate-400">Cada alteração de estado dispara uma nova renderização do componente.</p>
      <output className="my-6 block text-center text-6xl font-bold tabular-nums text-white" aria-live="polite">{valor}</output>
      <div className="grid grid-cols-3 gap-3">
        {botoes.map(({ rotulo, acao, classe }) => (
          <button
            key={acao}
            type="button"
            className={`rounded-lg px-3 py-2.5 font-semibold text-white transition focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 focus:ring-offset-slate-900 ${classe}`}
            onClick={acoes[acao]}
          >
            {rotulo}
          </button>
        ))}
      </div>
    </section>
  )
}

export default Contador
