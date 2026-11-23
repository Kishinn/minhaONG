import "./style.css";

document.querySelector("#app").innerHTML = `
  <main class="container">
    <h1>Minha ONG</h1>
    <p>Bem-vindo ao nosso projeto! Trabalhamos para transformar vidas e ajudar nossa comunidade.</p>

    <div class="status">
      <h2 id="status">Verificando a API...</h2>
      <p id="data"></p>
    </div>
  </main>
`;

async function verificarAPI() {
  const status = document.querySelector("#status");
  const data = document.querySelector("#data");

  try {
    const resposta = await fetch("/api/health");

    if (!resposta.ok) {
      throw new Error("Erro ao consultar a API");
    }

    const resultado = await resposta.json();

    status.textContent = `Status da API: ${resultado.status}`;
    data.textContent = `Data e horário: ${resultado.data}`;
  } catch (erro) {
    status.textContent = "Status da API: indisponível";
    data.textContent = "Não foi possível conectar ao servidor.";
    console.error(erro);
  }
}

verificarAPI();
