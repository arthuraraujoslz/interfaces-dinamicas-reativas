import { useState } from 'react'

function Formulario({ onAdicionarTarefa, pendentes }) {
  const [texto, setTexto] = useState('')
  const [erro, setErro] = useState('')

  function enviarFormulario(evento) {
    evento.preventDefault()
    const textoNormalizado = texto.trim()

    if (!textoNormalizado) {
      setErro('Digite uma tarefa antes de adicioná-la.')
      return
    }

    onAdicionarTarefa(textoNormalizado)
    setTexto('')
    setErro('')
  }

  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl shadow-slate-950/30">
      <p className="text-sm font-semibold uppercase tracking-widest text-indigo-300">Evento para cima</p>
      <h2 className="mt-2 text-2xl font-bold text-white">Nova tarefa</h2>
      <p className="mt-2 text-slate-400">O formulário controla apenas seu texto local e envia a nova tarefa ao componente pai.</p>

      <form className="mt-5 space-y-3" onSubmit={enviarFormulario} noValidate>
        <label className="block text-sm font-medium text-slate-200" htmlFor="nova-tarefa">Descrição</label>
        <input
          id="nova-tarefa"
          value={texto}
          onChange={(evento) => {
            setTexto(evento.target.value)
            setErro('')
          }}
          className={`w-full rounded-lg border bg-slate-950 px-3 py-2.5 text-white outline-none transition placeholder:text-slate-500 focus:ring-2 ${erro ? 'border-rose-500 focus:ring-rose-500/30' : 'border-slate-700 focus:border-indigo-400 focus:ring-indigo-400/30'}`}
          placeholder="Exemplo: revisar callbacks"
          aria-invalid={Boolean(erro)}
          aria-describedby={erro ? 'erro-formulario' : undefined}
        />
        {erro && <p id="erro-formulario" className="text-sm font-medium text-rose-400">{erro}</p>}
        <button type="submit" className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 font-semibold text-white transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 focus:ring-offset-slate-900">
          Adicionar tarefa
        </button>
      </form>

      <p className="mt-5 rounded-lg bg-slate-950 p-3 text-sm text-slate-300" aria-live="polite">
        {pendentes === 1 ? '1 tarefa pendente' : `${pendentes} tarefas pendentes`}
      </p>
    </section>
  )
}

export default Formulario
