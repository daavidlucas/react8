import { Link } from 'react-router-dom'
import Card from '../components/Card'

const recursos = [
  ['🔎', 'Busca e detalhes', 'Pesquise por nome ou número e veja tipos, medidas e atributos.'],
  ['⭐', 'Favoritos', 'Salve seus Pokémons preferidos. Eles ficam guardados no navegador.'],
  ['🌙', 'Tema claro e escuro', 'Escolha o tema que preferir; ele é lembrado na próxima visita.'],
]

export default function Home() {
  return (
    <section>
      <div className="mb-10 text-center">
        <h1 className="mb-3 text-4xl font-bold sm:text-5xl">Pokédex React</h1>
        <p className="mx-auto mb-6 max-w-xl text-lg text-gray-600 dark:text-gray-400">
          Explore Pokémons com dados da PokeAPI. Feito com React, Tailwind CSS e React Router.
        </p>
        <Link
          to="/pokemons"
          className="inline-block rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          Explorar Pokémons →
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {recursos.map(([icone, titulo, texto]) => (
          <Card key={titulo} title={`${icone} ${titulo}`}>
            {texto}
          </Card>
        ))}
      </div>
    </section>
  )
}
