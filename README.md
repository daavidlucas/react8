# ⚡ Pokédex React

Aplicação web para explorar Pokémons, feita com **React**, **Tailwind CSS** e **React Router**, consumindo a [PokeAPI](https://pokeapi.co). Projeto final do curso, publicado online.

🔗 **Deploy:** [https://SEU-PROJETO.vercel.app](https://SEU-PROJETO.vercel.app)
📦 **Repositório:** [https://github.com/SEU-USUARIO/projeto-final-react](https://github.com/SEU-USUARIO/projeto-final-react)

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-6-CA4245?logo=reactrouter&logoColor=white)

## 📸 Prints de tela

### Desktop

![Versão desktop](docs/screenshots/desktop.png)

### Mobile

<img src="docs/screenshots/mobile.png" alt="Versão mobile" width="300" />

## ✨ Funcionalidades

- **Listagem paginada** de Pokémons com imagem, nome e número.
- **Busca** por nome ou número.
- **Página de detalhes** (`/pokemons/:nome`) com tipos, altura, peso e atributos base.
- **Favoritos** com estado global (Context API), salvos no `localStorage`.
- **Tema claro e escuro**, com a preferência salva e aplicada antes do carregamento (sem "piscar").
- **Feedback de estados**: loading (spinner), erro de conexão com "Tentar novamente", e "Pokémon não encontrado" (404).
- **Responsivo**: menu hambúrguer no celular e grid adaptável.
- **Navegação sem recarregar** (SPA), com link ativo no menu.

## 🛠️ Tecnologias utilizadas

| Tecnologia | Uso |
| --- | --- |
| [React 18](https://react.dev) | Interface com componentes e hooks |
| [Vite](https://vitejs.dev) | Servidor de desenvolvimento e build |
| [Tailwind CSS 3](https://tailwindcss.com) | Estilização utilitária, responsiva e com `dark:` |
| [React Router 6](https://reactrouter.com) | Rotas, `NavLink`, `Outlet` e parâmetros de URL |
| [PokeAPI](https://pokeapi.co) | Dados dos Pokémons |
| Context API | Estado global (tema e favoritos) |
| ESLint | Qualidade e padronização do código |
| Vercel / Netlify | Hospedagem |

## 🚀 Como rodar localmente

Pré-requisito: [Node.js](https://nodejs.org) (versão LTS).

```bash
# 1. Clonar o repositório
git clone https://github.com/SEU-USUARIO/projeto-final-react.git
cd projeto-final-react

# 2. Instalar as dependências
npm install

# 3. Rodar em modo de desenvolvimento
npm run dev
```

Abra o endereço mostrado no terminal (normalmente http://localhost:5173).

### Scripts disponíveis

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera a versão de produção na pasta `dist` |
| `npm run preview` | Serve localmente o build de produção |
| `npm run lint` | Analisa o código com o ESLint |

### Variáveis de ambiente (opcional)

Copie `.env.example` para `.env` para trocar a URL da API:

```
VITE_API_URL=https://pokeapi.co/api/v2
```

## 🗂️ Estrutura de pastas

```
src/
├── components/   # Componentes reutilizáveis (Button, Card, Header, Footer, Layout...)
├── pages/        # Uma página por rota (Home, Pokemons, PokemonDetalhes, Favoritos, Sobre)
├── services/     # Comunicação com a API (api.js)
├── contexts/     # Estado global (tema e favoritos)
├── hooks/        # Hooks customizados (useFetch, useTheme, useFavorites)
├── App.jsx       # Definição das rotas
└── main.jsx      # BrowserRouter + Providers
```

## 🌐 Deploy

O projeto é uma SPA: as rotas (`/pokemons`, `/favoritos`...) existem só no navegador. Se alguém abrir direto `https://seu-site/favoritos`, o servidor não encontra esse arquivo e retornaria **404**. Por isso foi configurado o **fallback de SPA**, que devolve o `index.html` para qualquer rota e deixa o React Router decidir o que exibir:

| Plataforma | Arquivo de configuração |
| --- | --- |
| Vercel | `vercel.json` (`rewrites`) |
| Netlify | `public/_redirects` (`/* /index.html 200`) e `netlify.toml` |

### Publicar na Vercel

1. Envie o projeto para o GitHub.
2. Acesse [vercel.com](https://vercel.com) e entre com sua conta do GitHub.
3. Clique em **Add New → Project** e escolha o repositório.
4. A Vercel detecta o Vite automaticamente (`npm run build`, pasta `dist`). Clique em **Deploy**.

### Publicar na Netlify

1. Acesse [netlify.com](https://netlify.com) → **Add new site → Import an existing project**.
2. Escolha o repositório no GitHub.
3. Build command: `npm run build`. Publish directory: `dist`. Clique em **Deploy**.

### Testes feitos em produção

- [ ] Navegação pelo menu entre todas as páginas
- [ ] Abrir direto uma rota (ex.: `/favoritos`) e atualizar a página sem dar 404
- [ ] Listagem, paginação e busca (dados da API carregando)
- [ ] Página de detalhes e Pokémon inexistente (ex.: `/pokemons/abcxyz`)
- [ ] Favoritar e conferir na página Favoritos
- [ ] Tema claro/escuro mantido ao recarregar
- [ ] Layout no celular (menu hambúrguer, cards)

## 🧪 Qualidade do código

O build de produção (`npm run build`) e o `npm run lint` rodam sem erros nem avisos.

## 💭 Reflexão

**Qual o impacto de ter um projeto documentado e publicado no seu portfólio como desenvolvedor? Por que o README é a primeira coisa que um recrutador lê?**

### O impacto de um projeto publicado e documentado

- **Prova de que você entrega.** Um link funcionando mostra que o projeto saiu do seu computador e passou por todo o ciclo: desenvolvimento, build, correção de erros, deploy e testes em produção. Isso vale mais do que dizer "sei React" no currículo.
- **Evidência concreta de habilidade.** O código no GitHub mostra como você organiza pastas, nomeia coisas, trata erros e usa Git. O deploy mostra que o resultado funciona de verdade, para qualquer pessoa.
- **Facilidade de avaliação.** Um recrutador, ou um gestor técnico, pode abrir o link em segundos, sem instalar nada. Quanto menos esforço para ver o trabalho, maiores as chances de ele realmente ser visto.
- **Diferencial.** Muitas pessoas têm apenas exercícios de curso sem publicação. Um projeto no ar, com README claro, destaca o candidato, principalmente para quem está começando e ainda não tem experiência profissional.
- **Base para conversas.** Em entrevistas, o projeto vira assunto: decisões tomadas (por que Context API? por que separar `services`?), problemas resolvidos (o 404 nas rotas no deploy) e próximos passos.
- **Aprendizado real.** Publicar ensina coisas que o ambiente local esconde, como o fallback de SPA, variáveis de ambiente e diferenças entre desenvolvimento e produção.

### Por que o README é a primeira coisa que um recrutador lê

- **É a "porta de entrada" do repositório.** O GitHub exibe o README logo abaixo da lista de arquivos. Ninguém começa lendo o código sem antes entender do que se trata o projeto.
- **Recrutadores têm pouco tempo.** Eles olham muitos perfis e decidem em poucos segundos se vale continuar. Um README com descrição, prints e link do deploy responde rápido: o que é, como é, e se funciona.
- **Mostra comunicação.** Escrever bem, de forma clara e organizada, é uma habilidade profissional. Em equipes, outras pessoas precisam entender e rodar o seu código; o README mostra que você pensa nisso.
- **Mostra cuidado e profissionalismo.** Um projeto com README completo (descrição, tecnologias, instruções de instalação, links) transmite organização. Um repositório sem README passa a impressão de abandono, mesmo que o código seja bom.
- **Quem não é técnico também lê.** Parte de quem faz a triagem não vai ler código. O README, com prints e o link, é o que essa pessoa consegue avaliar.

### Conclusão

Ter um projeto publicado e bem documentado transforma "eu estudei" em "eu construí e entreguei". O deploy comprova que funciona; o README faz com que as pessoas entendam e queiram olhar. Juntos, formam a parte mais visível do portfólio de quem está começando na carreira.

## 👤 Autor

**SEU NOME**
GitHub: [@SEU-USUARIO](https://github.com/SEU-USUARIO) · LinkedIn: [seu-perfil](https://www.linkedin.com/in/seu-perfil)

Dados fornecidos pela [PokeAPI](https://pokeapi.co).
