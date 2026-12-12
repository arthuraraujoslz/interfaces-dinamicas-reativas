import { createContext, useEffect, useState } from 'react'

export const ThemeContext = createContext(null)

function obterTemaInicial() {
  const temaSalvo = localStorage.getItem('tema')
  return temaSalvo === 'light' ? 'light' : 'dark'
}

export function ThemeProvider({ children }) {
  const [tema, setTema] = useState(obterTemaInicial)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', tema === 'dark')
    localStorage.setItem('tema', tema)
  }, [tema])

  function alternarTema() {
    setTema((temaAtual) => (temaAtual === 'dark' ? 'light' : 'dark'))
  }

  return (
    <ThemeContext.Provider value={{ tema, alternarTema }}>
      {children}
    </ThemeContext.Provider>
  )
}
