const FILTROS = [
  { id: 'todas', rotulo: 'Todas' },
  { id: 'pendentes', rotulo: 'Pendentes' },
  { id: 'concluidas', rotulo: 'Concluídas' },
]

function Lista({ tarefas, pendentes, filtro, onAlterarFiltro, onAlternarTarefa, onRemoverTarefa }) {
  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl shadow-slate-950/30">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-300">Dados para baixo</p>
          <h2 className="mt-2 text-2xl font-bold text-white">Lista de tarefas</h2>
          <p className="mt-2 text-slate-400">{pendentes === 1 ? '1 tarefa pendente' : `${pendentes} tarefas pendentes`} no estado compartilhado.</p>
        </div>
        <div className="flex flex-wrap gap-2" aria-label="Filtros de tarefas">
          {FILTROS.map(({ id, rotulo }) => (
            <button
              key={id}
              type="button"
              className={`rounded-full px-3 py-1.5 text-sm font-semibold transition ${filtro === id ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
              onClick={() => onAlterarFiltro(id)}
            >
              {rotulo}
            </button>
          ))}
        </div>
      </div>

      {tarefas.length === 0 ? (
        <p className="mt-6 rounded-lg border border-dashed border-slate-700 p-5 text-slate-400">Nenhuma tarefa encontrada neste filtro.</p>
      ) : (
        <ul className="mt-6 divide-y divide-slate-800">
          {tarefas.map((tarefa) => (
            <li key={tarefa.id} className="flex items-center justify-between gap-4 py-4">
              <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-3">
                <input
                  type="checkbox"
                  checked={tarefa.concluida}
                  onChange={() => onAlternarTarefa(tarefa.id)}
                  className="h-4 w-4 rounded border-slate-600 bg-slate-950 text-emerald-500 focus:ring-emerald-400"
                />
                <span className={`truncate ${tarefa.concluida ? 'text-slate-500 line-through' : 'text-white'}`}>{tarefa.titulo}</span>
              </label>
              <button
                type="button"
                className="rounded-md px-3 py-1.5 text-sm font-semibold text-rose-300 transition hover:bg-rose-500/10 hover:text-rose-200"
                onClick={() => onRemoverTarefa(tarefa.id)}
              >
                Remover
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default Lista
