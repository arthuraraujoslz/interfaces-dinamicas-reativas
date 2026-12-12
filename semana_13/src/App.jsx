import { useEffect, useState } from 'react'
import PokemonCard from './components/PokemonCard.jsx'

function App() {
  const [busca, setBusca] = useState('')
  const [pokemon, setPokemon] = useState(null)
  const [estado, setEstado] = useState('idle')
  const [mensagem, setMensagem] = useState('')
  const [termoConsultado, setTermoConsultado] = useState('')
  const loading = estado === 'loading'

  async function buscarPokemon(termo) {
    const termoNormalizado = String(termo).trim().toLowerCase()

    if (!termoNormalizado) {
      setPokemon(null)
      setEstado('not-found')
      setMensagem('Digite o nome ou o número de um Pokémon para pesquisar.')
      return
    }

    try {
      setEstado('loading')
      setPokemon(null)
      setMensagem('')

      const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(termoNormalizado)}`)

      if (!resposta.ok) {
        if (resposta.status === 404) {
          setEstado('not-found')
          setMensagem(`Não encontramos nenhum Pokémon para “${termoNormalizado}”.`)
          return
        }

        throw new Error(`A API respondeu com o status ${resposta.status}.`)
      }

      const dados = await resposta.json()
      setPokemon(dados)
      setEstado('success')
    } catch (erro) {
      setPokemon(null)
      setEstado('error')
      setMensagem(erro instanceof Error ? erro.message : 'Não foi possível concluir a busca.')
    } finally {
      setTermoConsultado(termoNormalizado)
    }
  }

  function enviarBusca(evento) {
    evento.preventDefault()
    buscarPokemon(busca)
  }

  function limparBusca() {
    setBusca('')
    setPokemon(null)
    setEstado('idle')
    setMensagem('')
    setTermoConsultado('')
  }

  useEffect(() => {
    buscarPokemon('pikachu')
  }, [])

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-10 text-slate-100 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <header className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-yellow-300">Entregável 6 · Semana 13</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">Buscador Pokédex</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-slate-300">Uma única função assíncrona atende o carregamento padrão e as buscas do formulário.</p>
        </header>

        <form className="mt-10 flex flex-col gap-3 sm:flex-row" onSubmit={enviarBusca}>
          <label className="sr-only" htmlFor="busca">Nome ou número do Pokémon</label>
          <input
            id="busca"
            value={busca}
            onChange={(evento) => setBusca(evento.target.value)}
            className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/30"
            placeholder="Exemplo: pikachu, charizard ou 25"
          />
          <button type="submit" disabled={loading} className="rounded-xl bg-indigo-500 px-6 py-3 font-semibold text-white transition hover:bg-indigo-400 disabled:cursor-not-allowed disabled:bg-slate-700">
            {loading ? 'Buscando...' : 'Buscar'}
          </button>
        </form>

        <section className="mt-8" aria-live="polite">
          {loading && (
            <div className="flex min-h-80 flex-col items-center justify-center rounded-3xl border border-slate-800 bg-slate-900 p-8 text-center">
              <div className="h-12 w-12 animate-spin rounded-full border-4 border-indigo-300 border-t-transparent" />
              <p className="mt-5 font-semibold text-white">Consultando a PokéAPI...</p>
            </div>
          )}

          {estado === 'error' && (
            <div className="rounded-2xl border border-rose-500/40 bg-rose-500/10 p-7 text-rose-100">
              <h2 className="text-xl font-bold">Erro de conexão/API</h2>
              <p className="mt-2">{mensagem}</p>
            </div>
          )}

          {estado === 'not-found' && (
            <div className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-7 text-amber-100">
              <h2 className="text-xl font-bold">Pokémon não encontrado</h2>
              <p className="mt-2">{mensagem}</p>
              <button type="button" className="mt-5 rounded-lg bg-amber-400 px-4 py-2.5 font-semibold text-slate-950 transition hover:bg-amber-300" onClick={limparBusca}>Limpar</button>
            </div>
          )}

          {estado === 'success' && pokemon && <PokemonCard pokemon={pokemon} />}

          {estado === 'idle' && <p className="rounded-xl border border-dashed border-slate-700 p-5 text-center text-slate-400">Pesquise por um nome ou número para consultar a PokéAPI.</p>}
        </section>

        {termoConsultado && !loading && <p className="mt-5 text-center text-sm text-slate-500">Última consulta: {termoConsultado}</p>}
      </div>
    </main>
  )
}

export default App
