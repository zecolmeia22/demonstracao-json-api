# 🌐 Demonstração de Comunicação com API (Usando JSON)

Este projeto demonstra a funcionalidade essencial de **buscar dados externos** (consumo de API) em JavaScript, utilizando a API pública do GitHub como exemplo. O foco é ilustrar como um programa faz uma requisição, recebe uma resposta (em JSON) e a processa.

## 🎯 Objetivo

O objetivo desta atividade é demonstrar o ciclo de vida completo de uma requisição Web:
1.  Fazer uma **Requisição HTTP** a um servidor.
2.  Receber a **Resposta JSON**.
3.  Converter essa resposta em um **Objeto JavaScript** utilizável.
4.  Tratar possíveis **erros de comunicação**.

---

## 💻 Funcionalidade: `fetch` e Promises

O arquivo (`requisicao.js`) utiliza a função **`fetch()`** nativa do JavaScript, que é a ferramenta padrão para fazer requisições de rede.

O fluxo de dados é controlado por **Promises**, que gerenciam operações assíncronas (que não são instantâneas, como esperar uma resposta da internet).

### 1. O Pedido (`fetch(API_URL)`)

* **Ação:** O código inicia uma requisição `GET` para a URL da API do GitHub: `https://api.github.com/users/zecolmeia22`.
* **Conceito:** O `fetch` retorna uma **Promise** que representa a resposta futura da rede.

### 2. Tratamento da Resposta (`.then(response => ... )`)

* **Verificação de Status:** A primeira etapa `.then()` verifica se a requisição foi bem-sucedida (`response.ok` ou `status 200`). Se houver um erro, como 404 (Não Encontrado), o processo é interrompido e enviado para o `.catch()`.
* **Decodificação JSON:** O método **`.json()`** é chamado na resposta. **Este método é o responsável por executar o `JSON.parse()`** automaticamente, transformando a string JSON recebida em um objeto JavaScript.

### 3. Uso dos Dados (`.then(dadosGitHub => ... )`)

* **Ação:** A segunda etapa `.then()` recebe o objeto JavaScript (`dadosGitHub`) já decodificado e acessa suas propriedades diretamente: `dadosGitHub.name`, `dadosGitHub.location`, etc.
* **Conceito:** Neste ponto, os dados JSON se comportam como qualquer objeto JavaScript.

### 4. Tratamento de Erros (`.catch(error => ... )`)

* **Ação:** O bloco `.catch()` é executado se houver qualquer falha durante o processo (erro de rede, URL incorreta, ou status HTTP de erro).

---

## 🚀 Como Executar

Para rodar o projeto e ver a busca de dados em tempo real:

1.  **Pré-requisito:** O **Node.js** deve estar instalado para executar o código em seu terminal.
2.  **Abra o Terminal:** No VS Code, abra o Terminal.
3.  **Execute o Arquivo:** Digite o comando:

```bash
node requisicao.js