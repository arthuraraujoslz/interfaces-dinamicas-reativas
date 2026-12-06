import { useState } from 'react'

const PRODUTOS = [
  { id: 'caderno', nome: 'Caderno pontilhado', descricao: 'Ideal para anotações organizadas.', preco: 24.9 },
  { id: 'caneta', nome: 'Caneta gel', descricao: 'Escrita macia para todos os dias.', preco: 8.5 },
  { id: 'mochila', nome: 'Mochila urbana', descricao: 'Espaço e conforto para a rotina.', preco: 119.9 },
]

const formatarMoeda = (valor) => valor.toLocaleString('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

function Carrinho() {
  const [carrinho, setCarrinho] = useState([])
  const [feedbackPorProduto, setFeedbackPorProduto] = useState({})
  const [nome, setNome] = useState('')
  const [erroNome, setErroNome] = useState(false)
  const [confirmacao, setConfirmacao] = useState('')

  const total = carrinho.reduce((acumulador, item) => acumulador + item.preco, 0)

  function adicionarProduto(produto) {
    const novoItem = {
      ...produto,
      uid: crypto.randomUUID(),
    }

    setCarrinho([...carrinho, novoItem])
    setFeedbackPorProduto({ ...feedbackPorProduto, [produto.id]: true })

    setTimeout(() => {
      setFeedbackPorProduto((estadoAtual) => ({
        ...estadoAtual,
        [produto.id]: false,
      }))
    }, 1200)
  }

  function removerProduto(uid) {
    setCarrinho(carrinho.filter((item) => item.uid !== uid))
  }

  function finalizarPedido(evento) {
    evento.preventDefault()

    if (!nome.trim()) {
      setErroNome(true)
      setConfirmacao('')
      return
    }

    setConfirmacao(`Pedido finalizado para ${nome.trim()}!`)
    setNome('')
    setErroNome(false)
    setCarrinho([])
  }

  return (
    <section className="space-y-6" aria-labelledby="titulo-carrinho">
      <div>
        <p className="text-sm font-semibold uppercase tracking-widest text-emerald-300">Mini projeto</p>
        <h2 id="titulo-carrinho" className="mt-2 text-3xl font-bold text-white">Carrinho de compras</h2>
        <p className="mt-2 text-slate-400">Itens imutáveis, feedback individual e total calculado diretamente com <code className="rounded bg-slate-800 px-1.5 py-0.5 text-emerald-200">reduce</code>.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {PRODUTOS.map((produto) => {
          const foiAdicionado = feedbackPorProduto[produto.id]

          return (
            <article key={produto.id} className="flex flex-col rounded-xl border border-slate-800 bg-slate-900 p-5">
              <h3 className="text-lg font-bold text-white">{produto.nome}</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-slate-400">{produto.descricao}</p>
              <p className="mt-5 text-xl font-bold text-emerald-300">{formatarMoeda(produto.preco)}</p>
              <button
                type="button"
                className={`mt-4 rounded-lg px-4 py-2.5 text-sm font-semibold text-white transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 ${foiAdicionado ? 'bg-emerald-600 focus:ring-emerald-400' : 'bg-indigo-600 hover:bg-indigo-500 focus:ring-indigo-400'}`}
                onClick={() => adicionarProduto(produto)}
              >
                {foiAdicionado ? 'Adicionado! ✓' : 'Adicionar ao carrinho'}
              </button>
            </article>
          )
        })}
      </div>

      <div className="grid gap-6 rounded-2xl border border-slate-800 bg-slate-900 p-6 lg:grid-cols-[1.25fr_.75fr]">
        <div>
          <h3 className="text-xl font-bold text-white">Seu carrinho</h3>
          {carrinho.length === 0 ? (
            <p className="mt-4 rounded-lg border border-dashed border-slate-700 p-4 text-slate-400">Nenhum item adicionado ainda.</p>
          ) : (
            <ul className="mt-4 divide-y divide-slate-800">
              {carrinho.map((item) => (
                <li key={item.uid} className="flex items-center justify-between gap-4 py-3">
                  <div>
                    <p className="font-medium text-white">{item.nome}</p>
                    <p className="text-sm text-slate-400">{formatarMoeda(item.preco)}</p>
                  </div>
                  <button
                    type="button"
                    className="rounded-md px-3 py-1.5 text-sm font-semibold text-rose-300 transition hover:bg-rose-500/10 hover:text-rose-200"
                    onClick={() => removerProduto(item.uid)}
                  >
                    Remover
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <form className="rounded-xl bg-slate-950 p-5" onSubmit={finalizarPedido} noValidate>
          <p className="text-sm font-semibold uppercase tracking-wider text-slate-400">Checkout</p>
          <p className="mt-2 text-2xl font-bold text-white">{formatarMoeda(total)}</p>
          <label className="mt-5 block text-sm font-medium text-slate-200" htmlFor="nome">Nome</label>
          <input
            id="nome"
            value={nome}
            onChange={(evento) => {
              setNome(evento.target.value)
              setErroNome(false)
            }}
            className={`mt-1.5 w-full rounded-lg border bg-slate-900 px-3 py-2 text-white outline-none transition placeholder:text-slate-500 focus:ring-2 ${erroNome ? 'border-red-500 focus:ring-red-500/30' : 'border-slate-700 focus:border-indigo-400 focus:ring-indigo-400/30'}`}
            placeholder="Digite seu nome"
            aria-invalid={erroNome}
            aria-describedby={erroNome ? 'erro-nome' : undefined}
          />
          {erroNome && <p id="erro-nome" className="mt-2 text-sm font-medium text-red-400">Informe seu nome para finalizar o pedido.</p>}
          {confirmacao && <p className="mt-2 text-sm font-medium text-emerald-400" role="status">{confirmacao}</p>}
          <button type="submit" className="mt-5 w-full rounded-lg bg-emerald-600 px-4 py-2.5 font-semibold text-white transition hover:bg-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-slate-950">
            Finalizar pedido
          </button>
        </form>
      </div>
    </section>
  )
}

export default Carrinho
