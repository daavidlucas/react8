import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useFetch } from '../hooks/useFetch'
import { getPokemons, extrairId, urlImagem } from '../services/api'
import Card from '../components/Card'
import Button from '../components/Button'
import Spinner from '../components/Spinner'
import ErrorMessage from '../components/ErrorMessage'

const POR_PAGINA = 12

// A página só cuida de exibir. A chamada de API está em services/api.js
// e o controle de loading/error está no hook useFetch.
export default function Pokemons() {
  const navigate = useNavigate()
  const [pagina, setPagina] = useState(0)
  const [busca, setBusca] = useState('')

  const { data, loading, error, refetch } = useFetch(
    (signal) => getPokemons({ limit: POR_PAGINA, offset: pagina * POR_PAGINA }, signal),
    [pagina],
  )

  const totalPaginas = data ? Math.ceil(data.count / POR_PAGINA) : 0

  // Busca por nome ou número: leva para a página de detalhes (/pokemons/:nome).
  const handleBuscar = (e) => {
    e.preventDefault()
    const termo = busca.trim().toLowerCase()
    if (termo === '') return
    navigate(`/pokemons/${encodeURIComponent(termo)}`)
  }

  return (
    <section>
      <h1 className="mb-1 text-3xl font-bold">Pokémons</h1>
      <p className="mb-4 text-gray-600 dark:text-gray-400">Dados vindos da PokeAPI.</p>

      <form onSubmit={handleBuscar} className="mb-6 flex gap-2">
        <input
          type="text"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Buscar por nome ou número (ex.: pikachu, 25)"
          aria-label="Buscar Pokémon"
          className="flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-gray-600 dark:bg-gray-800 dark:focus:ring-blue-900"
        />
        <Button type="submit" disabled={busca.trim() === ''}>
          Buscar
        </Button>
      </form>

      {loading && <Spinner />}

      {error && !loading && (
        <ErrorMessage
          mensagem={
            error instanceof TypeError ? 'Falha na conexão. Verifique sua internet.' : error.message
          }
          onTentarNovamente={refetch}
        />
      )}

      {data && !loading && !error && (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {data.results.map((p) => {
              const id = extrairId(p.url)
              return (
                <Link key={p.name} to={`/pokemons/${p.name}`} className="block">
                  <Card
                    title={<span className="capitalize">{p.name}</span>}
                    subtitle={`#${String(id).padStart(3, '0')}`}
                    image={
                      <img
                        src={urlImagem(id)}
                        alt={p.name}
                        loading="lazy"
                        className="h-28 w-28 object-contain"
                      />
                    }
                  />
                </Link>
              )
            })}
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <Button
              variant="secondary"
              onClick={() => setPagina((p) => p - 1)}
              disabled={pagina === 0}
            >
              ← Anterior
            </Button>
            <span className="text-sm text-gray-600 dark:text-gray-400">
              Página {pagina + 1} de {totalPaginas}
            </span>
            <Button
              variant="secondary"
              onClick={() => setPagina((p) => p + 1)}
              disabled={pagina + 1 >= totalPaginas}
            >
              Próxima →
            </Button>
          </div>
        </>
      )}
    </section>
  )
}
