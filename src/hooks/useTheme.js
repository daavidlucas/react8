import { useContext } from 'react'
import { ThemeContext } from '../contexts/theme'

// Hook customizado: facilita o acesso ao tema e avisa se faltar o Provider.
export function useTheme() {
  const contexto = useContext(ThemeContext)
  if (!contexto) {
    throw new Error('useTheme deve ser usado dentro de um <ThemeProvider>')
  }
  return contexto
}
