import { Link } from 'react-router-dom'
import { useFavorites } from '../hooks/useFavorites'
import { urlImagem } from '../services/api'
import Card from '../components/Card'
import Button from '../components/Button'

export default function Favoritos() {
  const { favoritos, alternarFavorito } = useFavorites()

  return (
    <section>
      <h1 className="mb-1 text-3xl font-bold">Favoritos ⭐</h1>
      <p className="mb-6 text-gray-600 dark:text-gray-400">
        Seus Pokémons favoritos ficam salvos neste navegador.
      </p>

      {favoritos.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 p-10 text-center dark:border-gray-700">
          <p className="mb-3 text-gray-600 dark:text-gray-400">
            Você ainda não favoritou nenhum Pokémon.
          </p>
          <Link to="/pokemons" className="text-blue-600 hover:underline dark:text-blue-400">
            Explorar Pokémons →
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {favoritos.map((f) => (
            <Card
              key={f.id}
              title={
                <Link to={`/pokemons/${f.nome}`} className="capitalize hover:underline">
                  {f.nome}
                </Link>
              }
              subtitle={`#${String(f.id).padStart(3, '0')}`}
              image={
                <Link to={`/pokemons/${f.nome}`}>
                  <img
                    src={urlImagem(f.id)}
                    alt={f.nome}
                    loading="lazy"
                    className="h-28 w-28 object-contain"
                  />
                </Link>
              }
              footer={
                <Button variant="outline" size="sm" onClick={() => alternarFavorito(f)}>
                  Remover
                </Button>
              }
            />
          ))}
        </div>
      )}
    </section>
  )
}
