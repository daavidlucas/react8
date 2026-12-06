import { useTheme } from '../hooks/useTheme'

export default function ThemeToggle() {
  const { tema, alternarTema } = useTheme()
  const escuro = tema === 'dark'

  return (
    <button
      onClick={alternarTema}
      aria-label={escuro ? 'Mudar para tema claro' : 'Mudar para tema escuro'}
      title={escuro ? 'Tema claro' : 'Tema escuro'}
      className="rounded-md p-2 text-lg text-gray-600 transition hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
    >
      {escuro ? '☀️' : '🌙'}
    </button>
  )
}
