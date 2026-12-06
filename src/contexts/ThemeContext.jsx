import { useEffect, useState } from 'react'
import { ThemeContext } from './theme'

const CHAVE = 'tema' // chave usada no localStorage

// Lê a preferência salva; se não houver, usa a preferência do sistema operacional.
function temaInicial() {
  try {
    const salvo = localStorage.getItem(CHAVE)
    if (salvo === 'light' || salvo === 'dark') return salvo
  } catch {
    // localStorage indisponível: segue para o padrão
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function ThemeProvider({ children }) {
  const [tema, setTema] = useState(temaInicial)

  // Sempre que o tema mudar: troca a classe "dark" no <html> e salva no localStorage.
  useEffect(() => {
    document.documentElement.classList.toggle('dark', tema === 'dark')
    try {
      localStorage.setItem(CHAVE, tema)
    } catch {
      // ignora falhas ao salvar
    }
  }, [tema])

  const alternarTema = () => setTema((atual) => (atual === 'dark' ? 'light' : 'dark'))

  return (
    <ThemeContext.Provider value={{ tema, alternarTema }}>{children}</ThemeContext.Provider>
  )
}
