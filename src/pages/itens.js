import { listarItens } from "../api.js";

export async function renderizarItens() {
  const app = document.querySelector("#tela-itens");

  app.innerHTML = `
    <section class="container">
      <h2>Itens disponíveis para doação</h2>
      <div id="lista-itens">Carregando itens...</div>
    </section>
  `;

  const lista = document.querySelector("#lista-itens");

  try {
    const itens = await listarItens();

    lista.innerHTML = "";

    if (itens.length === 0) {
      lista.textContent = "Nenhum item cadastrado.";
      return;
    }

    itens.forEach((item) => {
      const elemento = document.createElement("div");
      elemento.className = "status";

      const nome = document.createElement("h3");
      nome.textContent = item.nome;

      const detalhes = document.createElement("p");
      detalhes.textContent = `Categoria: ${item.categoria} | Unidade: ${item.unidade}`;

      elemento.append(nome, detalhes);
      lista.append(elemento);
    });
  } catch (erro) {
    lista.textContent = erro.message;
  }
}
