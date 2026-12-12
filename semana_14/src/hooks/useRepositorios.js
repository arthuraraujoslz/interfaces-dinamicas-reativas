import { useCallback, useEffect, useState } from 'react'
import { buscarRepositorios } from '../services/api.js'

export function useRepositorios(usuario = 'arthuraraujoslz') {
  const [dados, setDados] = useState([])
  const [loading, setLoading] = useState(true)
  const [erro, setErro] = useState('')

  const recarregar = useCallback(async () => {
    try {
      setLoading(true)
      setErro('')
      const repositorios = await buscarRepositorios(usuario)
      setDados(repositorios)
    } catch (erroAtual) {
      setErro(erroAtual instanceof Error ? erroAtual.message : 'Ocorreu um erro inesperado.')
    } finally {
      setLoading(false)
    }
  }, [usuario])

  useEffect(() => {
    recarregar()
  }, [recarregar])

  return { dados, loading, erro, recarregar }
}
