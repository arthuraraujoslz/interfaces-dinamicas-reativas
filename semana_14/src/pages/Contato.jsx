import { useState } from 'react'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'

function Contato() {
  const [enviado, setEnviado] = useState(false)

  function enviarFormulario(evento) {
    evento.preventDefault()
    setEnviado(true)
    evento.currentTarget.reset()
  }

  return (
    <section className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[.8fr_1.2fr]">
      <Card>
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-indigo-600 dark:text-indigo-300">Contato</p>
        <h1 className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">Vamos conversar</h1>
        <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">Conheça os canais profissionais de Arthur Araújo.</p>
        <a className="mt-6 inline-flex font-semibold text-indigo-700 transition hover:text-indigo-500 dark:text-indigo-300 dark:hover:text-indigo-200" href="https://github.com/arthuraraujoslz" target="_blank" rel="noreferrer">GitHub: arthuraraujoslz</a>
      </Card>

      <Card>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Envie uma mensagem</h2>
        <form className="mt-5 space-y-4" onSubmit={enviarFormulario}>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-200" htmlFor="nome">Nome<input id="nome" required className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white" /></label>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-200" htmlFor="email">E-mail<input id="email" type="email" required className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white" /></label>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-200" htmlFor="mensagem">Mensagem<textarea id="mensagem" required rows="4" className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white" /></label>
          <Button type="submit">Enviar mensagem</Button>
          {enviado && <p className="text-sm font-medium text-emerald-700 dark:text-emerald-300" role="status">Mensagem registrada com sucesso.</p>}
        </form>
      </Card>
    </section>
  )
}

export default Contato
