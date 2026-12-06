import { useEffect, useState } from 'react'

function TimerSessao() {
  const [segundos, setSegundos] = useState(0)

  useEffect(() => {
    const intervalo = setInterval(() => {
      setSegundos((prev) => prev + 1)
    }, 1000)

    return () => clearInterval(intervalo)
  }, [])

  return (
    <aside className="rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-4 py-3 text-sm text-indigo-100">
      Sessão ativa há <strong>{segundos}s</strong>. O intervalo é limpo ao desmontar o componente.
    </aside>
  )
}

export default TimerSessao
