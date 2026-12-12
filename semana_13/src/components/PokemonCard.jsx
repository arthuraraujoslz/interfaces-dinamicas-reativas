const formatarNome = (nome) => nome.replace(/-/g, ' ').replace(/\b\w/g, (letra) => letra.toUpperCase())

function PokemonCard({ pokemon }) {
  const imagem = pokemon.sprites.other['official-artwork'].front_default ?? pokemon.sprites.front_default

  return (
    <article className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-2xl shadow-slate-950/40">
      <div className="bg-gradient-to-br from-indigo-500/20 to-cyan-400/10 p-7 text-center">
        {imagem ? (
          <img className="mx-auto h-52 w-52 object-contain drop-shadow-2xl" src={imagem} alt={`Imagem oficial de ${formatarNome(pokemon.name)}`} />
        ) : (
          <div className="mx-auto flex h-52 w-52 items-center justify-center rounded-full bg-slate-800 text-slate-400">Sem imagem</div>
        )}
      </div>

      <div className="p-7">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-300">Pokédex #{String(pokemon.id).padStart(3, '0')}</p>
        <h2 className="mt-2 text-4xl font-bold tracking-tight text-white">{formatarNome(pokemon.name)}</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {pokemon.types.map(({ type }) => <span key={type.name} className="rounded-full bg-indigo-500/15 px-3 py-1 text-sm font-semibold text-indigo-200 ring-1 ring-inset ring-indigo-400/30">{formatarNome(type.name)}</span>)}
        </div>

        <dl className="mt-7 grid grid-cols-2 gap-4">
          <div className="rounded-xl bg-slate-950 p-4"><dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">Altura</dt><dd className="mt-1 text-xl font-bold text-white">{(pokemon.height / 10).toFixed(1)} m</dd></div>
          <div className="rounded-xl bg-slate-950 p-4"><dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">Peso</dt><dd className="mt-1 text-xl font-bold text-white">{(pokemon.weight / 10).toFixed(1)} kg</dd></div>
        </dl>

        <h3 className="mt-7 text-lg font-bold text-white">Atributos base</h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {pokemon.stats.map(({ base_stat, stat }) => (
            <div key={stat.name} className="rounded-lg bg-slate-950 p-3">
              <div className="flex justify-between gap-4 text-sm"><span className="text-slate-400">{formatarNome(stat.name)}</span><strong className="text-white">{base_stat}</strong></div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-800"><div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400" style={{ width: `${Math.min(base_stat, 100)}%` }} /></div>
            </div>
          ))}
        </div>
      </div>
    </article>
  )
}

export default PokemonCard
