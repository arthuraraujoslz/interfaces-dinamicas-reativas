export async function buscarRepositorios(usuario = 'arthuraraujoslz') {
  const resposta = await fetch(`https://api.github.com/users/${encodeURIComponent(usuario)}/repos?sort=updated`)

  if (!resposta.ok) {
    throw new Error(`Não foi possível carregar os repositórios (status ${resposta.status}).`)
  }

  return resposta.json()
}
