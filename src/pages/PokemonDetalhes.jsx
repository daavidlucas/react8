import { Link, useParams } from 'react-router-dom'
import { useFetch } from '../hooks/useFetch'
import { useFavorites } from '../hooks/useFavorites'
import { getPokemon, ApiError } from '../services/api'
import Button from '../components/Button'
import Spinner from '../components/Spinner'
import ErrorMessage from '../components/ErrorMessage'
import TypeBadge from '../components/TypeBadge'

const nomesStats = {
  hp: 'HP',
  attack: 'Ataque',
  defense: 'Defesa',
  'special-attack': 'Atq. Esp.',
  'special-defense': 'Def. Esp.',
  speed: 'Velocidade',
}

export default function PokemonDetalhes() {
  // Parâmetro dinâmico da rota /pokemons/:nome
  const { nome } = useParams()
  const { isFavorito, alternarFavorito } = useFavorites()

  const { data: pokemon, loading, error, refetch } = useFetch(
    (signal) => getPokemon(nome.toLowerCase(), signal),
    [nome],
  )

  const voltar = (
    <Link to="/pokemons" className="text-sm text-blue-600 hover:underline dark:text-blue-400">
      ← Voltar para a lista
    </Link>
  )

  if (loading) return <Spinner />

  if (error) {
    // 404: Pokémon não existe -> tela amigável
    if (error instanceof ApiError && error.status === 404) {
      return (
        <section className="py-10 text-center">
          <div className="mb-2 text-6xl">🤔</div>
          <h1 className="text-2xl font-bold">Pokémon não encontrado</h1>
          <p className="mb-6 mt-1 text-gray-600 dark:text-gray-400">
            Não existe nenhum Pokémon chamado <strong>"{nome}"</strong>.
          </p>
          {voltar}
        </section>
      )
    }
    return (
      <section className="space-y-4">
        {voltar}
        <ErrorMessage
          mensagem={
            error instanceof TypeError ? 'Falha na conexão. Verifique sua internet.' : error.message
          }
          onTentarNovamente={refetch}
        />
      </section>
    )
  }

  if (!pokemon) return null

  const imagem =
    pokemon.sprites?.other?.['official-artwork']?.front_default || pokemon.sprites?.front_default
  const favorito = isFavorito(pokemon.id)

  return (
    <section>
      {voltar}

      <article className="mt-4 overflow-hidden rounded-xl border border-gray-200 bg-white shadow dark:border-gray-700 dark:bg-gray-800 md:flex">
        <div className="flex items-center justify-center bg-gray-50 p-8 dark:bg-gray-700/50 md:w-2/5">
          {imagem ? (
            <img src={imagem} alt={pokemon.name} className="h-56 w-56 object-contain" />
          ) : (
            <span className="text-7xl">❓</span>
          )}
        </div>

        <div className="p-6 md:w-3/5">
          <div className="flex items-baseline justify-between">
            <h1 className="text-3xl font-bold capitalize">{pokemon.name}</h1>
            <span className="font-mono text-gray-400">#{String(pokemon.id).padStart(3, '0')}</span>
          </div>

          <div className="mt-2 flex gap-2">
            {pokemon.types.map(({ type }) => (
              <TypeBadge key={type.name} tipo={type.name} />
            ))}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 text-center">
            <div className="rounded-lg bg-gray-100 p-3 dark:bg-gray-700">
              <p className="text-xs text-gray-500 dark:text-gray-400">Altura</p>
              <p className="font-semibold">{(pokemon.height / 10).toFixed(1)} m</p>
            </div>
            <div className="rounded-lg bg-gray-100 p-3 dark:bg-gray-700">
              <p className="text-xs text-gray-500 dark:text-gray-400">Peso</p>
              <p className="font-semibold">{(pokemon.weight / 10).toFixed(1)} kg</p>
            </div>
          </div>

          <h2 className="mb-2 mt-5 text-sm font-semibold text-gray-700 dark:text-gray-300">
            Atributos base
          </h2>
          <ul className="space-y-2">
            {pokemon.stats.map((s) => (
              <li key={s.stat.name} className="flex items-center gap-3 text-sm">
                <span className="w-24 text-gray-600 dark:text-gray-400">
                  {nomesStats[s.stat.name] ?? s.stat.name}
                </span>
                <span className="w-8 text-right font-mono">{s.base_stat}</span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-600">
                  <div
                    className="h-full rounded-full bg-blue-500"
                    style={{ width: `${Math.min(100, (s.base_stat / 150) * 100)}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>

          <Button
            className="mt-6 w-full"
            variant={favorito ? 'secondary' : 'primary'}
            onClick={() => alternarFavorito({ id: pokemon.id, nome: pokemon.name })}
          >
            {favorito ? '★ Remover dos favoritos' : '☆ Adicionar aos favoritos'}
          </Button>
        </div>
      </article>
    </section>
  )
}
