import "./style.css";
import { renderizarDoadores } from "./pages/doadores.js";
import { verificarSaude } from "./api.js";
import { renderizarItens } from "./pages/itens.js";
import { renderizarDoacoes } from "./pages/doacoes.js";

document.querySelector("#app").innerHTML = `
  <main class="container">
    <h1>Minha ONG</h1>
    <p>Trabalhamos para transformar vidas e ajudar nossa comunidade.</p>

    <div class="status">
      <h2 id="status">Verificando a API...</h2>
      <p id="data"></p>
    </div>

    <section id="tela-doadores"></section>
    <section id="tela-itens"></section>
    <section id="tela-doacoes"></section>
  </main>
`;

async function iniciar() {
  const status = document.querySelector("#status");
  const data = document.querySelector("#data");

  try {
    const resultado = await verificarSaude();

    status.textContent = `Status da API: ${resultado.status}`;
    data.textContent = `Data e horário: ${resultado.data}`;
  } catch (erro) {
    status.textContent = "API indisponível";
    data.textContent = erro.message;
  }

  await renderizarDoadores();
  await renderizarItens();
  await renderizarDoacoes();
}

iniciar();
