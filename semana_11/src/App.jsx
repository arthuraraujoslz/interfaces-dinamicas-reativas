import { useEffect, useState } from 'react'
import Formulario from './components/Formulario.jsx'
import Lista from './components/Lista.jsx'
import TimerSessao from './components/TimerSessao.jsx'

const TAREFAS_INICIAIS = [
  { id: 'componentes', titulo: 'Organizar os componentes', concluida: true },
  { id: 'lifting', titulo: 'Praticar lifting state up', concluida: false },
  { id: 'effects', titulo: 'Revisar dependências do useEffect', concluida: false },
]

function App() {
  const [tarefas, setTarefas] = useState(TAREFAS_INICIAIS)
  const [filtro, setFiltro] = useState('todas')
  const pendentes = tarefas.filter((tarefa) => !tarefa.concluida).length
  const tarefasVisiveis = tarefas.filter((tarefa) => {
    const regras = {
      todas: true,
      pendentes: !tarefa.concluida,
      concluidas: tarefa.concluida,
    }

    return regras[filtro]
  })

  useEffect(() => {
    document.title = pendentes === 0
      ? 'Todas as tarefas concluídas!'
      : `${pendentes} tarefas pendentes`
  }, [tarefas])

  function adicionarTarefa(titulo) {
    const novaTarefa = {
      id: crypto.randomUUID(),
      titulo,
      concluida: false,
    }

    setTarefas([...tarefas, novaTarefa])
    setFiltro('todas')
  }

  function alternarTarefa(id) {
    setTarefas(tarefas.map((tarefa) => (
      tarefa.id === id ? { ...tarefa, concluida: !tarefa.concluida } : tarefa
    )))
  }

  function removerTarefa(id) {
    setTarefas(tarefas.filter((tarefa) => tarefa.id !== id))
  }

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-10 text-slate-100 sm:px-6">
      <div className="mx-auto max-w-6xl space-y-8">
        <header className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-indigo-300">Entregável 4 · Semana 11</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">Lifting State Up e useEffect</h1>
          <p className="mt-4 text-lg leading-8 text-slate-300">O componente pai mantém o estado compartilhado; os filhos recebem dados por props e devolvem eventos por callbacks.</p>
        </header>

        <TimerSessao />

        <div className="grid gap-6 lg:grid-cols-[.85fr_1.4fr]">
          <Formulario onAdicionarTarefa={adicionarTarefa} pendentes={pendentes} />
          <Lista
            tarefas={tarefasVisiveis}
            pendentes={pendentes}
            filtro={filtro}
            onAlterarFiltro={setFiltro}
            onAlternarTarefa={alternarTarefa}
            onRemoverTarefa={removerTarefa}
          />
        </div>
      </div>
    </main>
  )
}

export default App
