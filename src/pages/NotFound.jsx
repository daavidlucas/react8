import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="py-10 text-center">
      <p className="text-6xl font-bold text-blue-600 dark:text-blue-400">404</p>
      <h1 className="mb-2 mt-2 text-3xl font-bold">Página não encontrada</h1>
      <p className="mb-6 text-gray-600 dark:text-gray-400">
        O endereço que você tentou acessar não existe.
      </p>
      <Link to="/" className="text-blue-600 hover:underline dark:text-blue-400">
        ← Voltar para a Home
      </Link>
    </section>
  )
}
