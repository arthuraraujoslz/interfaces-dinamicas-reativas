import { Link } from 'react-router-dom'
import Card from '../components/Card.jsx'

const atalhos = [
  { to: '/projetos', titulo: 'Projetos', descricao: 'Veja repositórios públicos carregados diretamente da GitHub API.' },
  { to: '/contato', titulo: 'Contato', descricao: 'Acesse links profissionais e envie uma mensagem pelo formulário.' },
]

function Home() {
  return (
    <section className="mx-auto max-w-6xl">
      <div className="rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-700 p-8 text-white shadow-2xl shadow-indigo-500/20 sm:p-12">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-indigo-100">Entrega parcial do projeto final</p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">Arthur Araújo</h1>
        <p className="mt-3 text-xl text-indigo-100">Engenharia de Software / Front-end</p>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-indigo-50">Portfólio construído com uma arquitetura modular, navegação de SPA, tema persistente e dados reais da GitHub API.</p>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {atalhos.map(({ to, titulo, descricao }) => (
          <Card key={to}>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{titulo}</h2>
            <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">{descricao}</p>
            <Link className="mt-5 inline-flex font-semibold text-indigo-700 transition hover:text-indigo-500 dark:text-indigo-300 dark:hover:text-indigo-200" to={to}>Abrir {titulo.toLowerCase()}</Link>
          </Card>
        ))}
      </div>
    </section>
  )
}

export default Home
