
const API_URL = 'https://api.github.com/users/zecolmeia22';

console.log("--- FAZENDO A REQUISIÇÃO (O PEDIDO) ---");
console.log(`Buscando dados em: ${API_URL}\n`);


fetch(API_URL)
  .then(response => {
    if (!response.ok) {
      throw new Error(`Erro de requisição: ${response.status}`);
    }
    return response.json(); 
  })
  .then(dadosGitHub => {
    console.log("--- DADOS RECEBIDOS E CONVERTIDOS (OBJETO JS) ---");
    console.log(`Tipo: ${typeof dadosGitHub}`);
    console.log(`Nome: ${dadosGitHub.name}`);
    console.log(`Localização: ${dadosGitHub.location}`);
    console.log(`Repositórios Públicos: ${dadosGitHub.public_repos}`);
    console.log("-------------------------------------------------");
  })
  .catch(error => {
    console.error("Ocorreu um erro ao buscar a API:", error);
  });