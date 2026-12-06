import Carrinho from './components/Carrinho.jsx'
import Contador from './components/Contador.jsx'

function App() {
  return (
    <main className="min-h-screen bg-slate-950 px-4 py-10 text-slate-100 sm:px-6">
      <div className="mx-auto max-w-6xl space-y-10">
        <header className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-indigo-300">Entregável 3 · Semana 10</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">Interatividade com React e useState</h1>
          <p className="mt-4 text-lg leading-8 text-slate-300">Estados mínimos, dados derivados e atualizações imutáveis para uma interface previsível.</p>
        </header>
        <div className="max-w-xl"><Contador /></div>
        <Carrinho />
      </div>
    </main>
  )
}

export default App
