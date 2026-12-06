import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'
import { useFavorites } from '../hooks/useFavorites'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/pokemons', label: 'Pokémons' },
  { to: '/favoritos', label: 'Favoritos' },
  { to: '/sobre', label: 'Sobre' },
]

const classeLink = ({ isActive }) =>
  'rounded-md px-3 py-2 text-sm font-medium transition-colors ' +
  (isActive
    ? 'bg-blue-600 text-white'
    : 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800')

export default function Header() {
  const [aberto, setAberto] = useState(false)
  const { favoritos } = useFavorites()

  const conteudo = (l) => (
    <>
      {l.label}
      {l.to === '/favoritos' && favoritos.length > 0 && (
        <span className="ml-1.5 rounded-full bg-yellow-400 px-1.5 py-0.5 text-xs font-bold text-gray-900">
          {favoritos.length}
        </span>
      )}
    </>
  )

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur dark:border-gray-800 dark:bg-gray-900/90">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
        <NavLink to="/" className="text-lg font-bold text-gray-900 dark:text-white">
          ⚡ Pokédex
        </NavLink>

        <div className="flex items-center gap-2">
          <ul className="hidden gap-1 sm:flex">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink to={l.to} end={l.end} className={classeLink}>
                  {conteudo(l)}
                </NavLink>
              </li>
            ))}
          </ul>

          <ThemeToggle />

          <button
            onClick={() => setAberto(!aberto)}
            className="rounded-md p-2 text-gray-600 hover:bg-gray-100 sm:hidden dark:text-gray-300 dark:hover:bg-gray-800"
            aria-label="Abrir menu"
            aria-expanded={aberto}
          >
            {aberto ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {aberto && (
        <ul className="space-y-1 border-t border-gray-200 px-4 py-3 sm:hidden dark:border-gray-800">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                end={l.end}
                onClick={() => setAberto(false)}
                className={(estado) => 'block ' + classeLink(estado)}
              >
                {conteudo(l)}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
