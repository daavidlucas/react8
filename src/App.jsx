import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Pokemons from './pages/Pokemons'
import PokemonDetalhes from './pages/PokemonDetalhes'
import Favoritos from './pages/Favoritos'
import Sobre from './pages/Sobre'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      {/* Layout principal (Header + Outlet + Footer) com as páginas como rotas filhas */}
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="pokemons" element={<Pokemons />} />
        <Route path="pokemons/:nome" element={<PokemonDetalhes />} />
        <Route path="favoritos" element={<Favoritos />} />
        <Route path="sobre" element={<Sobre />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
