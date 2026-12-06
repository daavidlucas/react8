import { useEffect, useState } from 'react'
import { FavoritesContext } from './favorites'

const CHAVE = 'favoritos'

function carregarFavoritos() {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE))
    return Array.isArray(salvo) ? salvo : []
  } catch {
    return []
  }
}

// Estado global dos favoritos, salvo no localStorage.
// Cada favorito é { id, nome }.
export function FavoritesProvider({ children }) {
  const [favoritos, setFavoritos] = useState(carregarFavoritos)

  useEffect(() => {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(favoritos))
    } catch {
      // ignora falhas ao salvar
    }
  }, [favoritos])

  const isFavorito = (id) => favoritos.some((f) => f.id === id)

  // Nunca mutamos o array: usamos filter e spread para criar um novo.
  const alternarFavorito = ({ id, nome }) => {
    setFavoritos((atual) =>
      atual.some((f) => f.id === id)
        ? atual.filter((f) => f.id !== id)
        : [...atual, { id, nome }],
    )
  }

  return (
    <FavoritesContext.Provider value={{ favoritos, isFavorito, alternarFavorito }}>
      {children}
    </FavoritesContext.Provider>
  )
}
