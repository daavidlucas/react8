import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

// Layout principal: Header e Footer em todas as páginas;
// o <Outlet /> renderiza a página da rota atual.
export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50 text-gray-900 transition-colors dark:bg-gray-900 dark:text-gray-100">
      <Header />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
