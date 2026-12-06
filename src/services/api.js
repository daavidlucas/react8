// Camada de serviço: toda a comunicação com a API fica aqui.
// Os componentes e páginas não conhecem URL, fetch nem tratamento de status HTTP.

const BASE_URL = import.meta.env.VITE_API_URL ?? 'https://pokeapi.co/api/v2'

// Erro com o status HTTP, para as telas poderem diferenciar 404, 500, etc.
export class ApiError extends Error {
  constructor(status, mensagem) {
    super(mensagem)
    this.name = 'ApiError'
    this.status = status
  }
}

// Função de fetch pronta e reutilizável.
export async function request(caminho, { signal } = {}) {
  const resposta = await fetch(`${BASE_URL}${caminho}`, { signal })

  // fetch não lança erro em 404/500: checamos response.ok manualmente.
  if (!resposta.ok) {
    throw new ApiError(resposta.status, `Erro ${resposta.status} ao acessar a API`)
  }

  return resposta.json()
}

// Lista paginada de Pokémon: GET /pokemon?limit=...&offset=...
export function getPokemons({ limit = 12, offset = 0 } = {}, signal) {
  return request(`/pokemon?limit=${limit}&offset=${offset}`, { signal })
}

// Detalhes de um Pokémon (pronto para as próximas entregas): GET /pokemon/:nome
export function getPokemon(nomeOuId, signal) {
  return request(`/pokemon/${encodeURIComponent(nomeOuId)}`, { signal })
}

// A listagem só traz nome e URL. O id está no final da URL; com ele montamos a imagem.
export function extrairId(url) {
  return url.split('/').filter(Boolean).pop()
}

export function urlImagem(id) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`
}
