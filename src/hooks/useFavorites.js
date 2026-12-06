import { useContext } from 'react'
import { FavoritesContext } from '../contexts/favorites'

export function useFavorites() {
  const contexto = useContext(FavoritesContext)
  if (!contexto) {
    throw new Error('useFavorites deve ser usado dentro de um <FavoritesProvider>')
  }
  return contexto
}
