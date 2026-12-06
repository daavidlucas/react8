import { useEffect, useState, useCallback } from 'react'

// Hook que executa uma chamada de API e controla loading / error / data.
// "fetcher" recebe um AbortSignal e deve retornar uma Promise (ver services/api.js).
// "deps" são as dependências que, ao mudar, refazem a requisição.
export function useFetch(fetcher, deps = []) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [tentativa, setTentativa] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function carregar() {
      setLoading(true)
      setError(null)
      try {
        const resultado = await fetcher(controller.signal)
        setData(resultado)
      } catch (erro) {
        if (erro.name === 'AbortError') return // requisição cancelada: ignora
        setError(erro)
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    carregar()

    // Cleanup: cancela a requisição se o componente desmontar ou as deps mudarem.
    return () => controller.abort()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, tentativa])

  const refetch = useCallback(() => setTentativa((t) => t + 1), [])

  return { data, loading, error, refetch }
}
