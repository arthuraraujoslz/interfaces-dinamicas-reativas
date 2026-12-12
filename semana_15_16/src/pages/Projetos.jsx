import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import { useRepositorios } from '../hooks/useRepositorios.js'

function Projetos() {
  const { dados, loading, erro, recarregar } = useRepositorios()

  return (
    <section className="mx-auto max-w-6xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-indigo-600 dark:text-indigo-300">GitHub API</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 dark:text-white">Projetos públicos</h1>
          <p className="mt-3 text-slate-600 dark:text-slate-300">Repositórios de arthuraraujoslz carregados automaticamente pela API pública do GitHub.</p>
        </div>
        <Button type="button" variant="secondary" onClick={recarregar} disabled={loading}>{loading ? 'Atualizando...' : 'Atualizar lista'}</Button>
      </div>

      {loading && <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">Carregando repositórios...</div>}

      {erro && <div className="mt-8 rounded-2xl border border-rose-300 bg-rose-50 p-6 text-rose-800 dark:border-rose-500/40 dark:bg-rose-500/10 dark:text-rose-100"><h2 className="font-bold">Não foi possível carregar os projetos</h2><p className="mt-2">{erro}</p></div>}

      {!loading && !erro && (
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {dados.map((repositorio) => (
            <Card key={repositorio.id} className="flex flex-col">
              <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-300">{repositorio.language ?? 'Projeto'}</p>
              <h2 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">{repositorio.name}</h2>
              <p className="mt-3 flex-1 text-sm leading-6 text-slate-600 dark:text-slate-300">{repositorio.description ?? 'Repositório sem descrição cadastrada.'}</p>
              <a className="mt-5 font-semibold text-indigo-700 transition hover:text-indigo-500 dark:text-indigo-300 dark:hover:text-indigo-200" href={repositorio.html_url} target="_blank" rel="noreferrer">Ver no GitHub</a>
            </Card>
          ))}
        </div>
      )}
    </section>
  )
}

export default Projetos
