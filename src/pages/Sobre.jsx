import Card from '../components/Card'
import Button from '../components/Button'
import { useTheme } from '../hooks/useTheme'

export default function Sobre() {
  const { tema, alternarTema } = useTheme()

  return (
    <section>
      <h1 className="mb-6 text-3xl font-bold">Sobre o projeto</h1>

      <div className="grid gap-4 md:grid-cols-2">
        <Card title="Objetivo" subtitle="Arquitetura limpa e organizada">
          Sair dos exercícios isolados e construir um projeto real, com pastas bem definidas,
          componentes reutilizáveis e uma camada de serviço para a API.
        </Card>

        <Card
          title="Tema do app"
          subtitle="Context API + localStorage"
          footer={
            <Button size="sm" onClick={alternarTema}>
              Alternar para {tema === 'dark' ? 'claro' : 'escuro'}
            </Button>
          }
        >
          Tema atual: <strong>{tema === 'dark' ? 'escuro 🌙' : 'claro ☀️'}</strong>. A preferência é
          salva no navegador e mantida ao recarregar a página.
        </Card>

        <Card title="Variações do Button" className="md:col-span-2">
          <div className="flex flex-wrap gap-2">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="outline">Outline</Button>
            <Button disabled>Desabilitado</Button>
          </div>
        </Card>
      </div>
    </section>
  )
}
