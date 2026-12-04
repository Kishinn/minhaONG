import { listarDoacoes, criarDoacao, listarDoadores, listarItens } from "../api.js";
console.log("TELA DE DOAÇÕES CARREGADA!");
export async function renderizarDoacoes() {
  const app = document.querySelector("#tela-doacoes");

  app.innerHTML = `
    <section class="container">
      <h2>Cadastro de Doações</h2>

      <form id="form-doacao">
        <label>Doador</label>
        <select id="id-doador" required>
          <option value="">Selecione um doador</option>
        </select>

        <label>Item</label>
        <select id="id-item" required>
          <option value="">Selecione um item</option>
        </select>

        <label>Quantidade</label>
        <input type="number" id="quantidade" min="1" required>

        <label>Observação</label>
        <textarea id="observacao"></textarea>

        <button type="submit">Cadastrar doação</button>
      </form>

      <h2>Doações cadastradas</h2>
      <div id="lista-doacoes">Carregando...</div>
    </section>
  `;

  const doadorSelect = document.querySelector("#id-doador");
  console.log("CAMPO DOADOR:", doadorSelect);
  const itemSelect = document.querySelector("#id-item");
  const lista = document.querySelector("#lista-doacoes");

  try {
    const [doadores, itens] = await Promise.all([listarDoadores(), listarItens()]);
    console.log("TOTAL DE DOADORES:", doadores.length);
    console.log("NOME DO PRIMEIRO DOADOR:", doadores[0]?.nome);
    console.log("CAMPO SELECT:", doadorSelect.outerHTML);
    console.log("DOADORES RECEBIDOS:", doadores);
    console.log("ITENS RECEBIDOS:", itens);
    doadores.forEach((doador) => {
      doadorSelect.innerHTML += `
        <option value="${doador.id_doador}">${doador.nome}</option>
      `;
    });

    itens.forEach((item) => {
      itemSelect.innerHTML += `
        <option value="${item.id_item}">${item.nome}</option>
      `;
    });
  } catch (erro) {
    lista.textContent = erro.message;
    return;
  }

  document.querySelector("#form-doacao").addEventListener("submit", async (evento) => {
    evento.preventDefault();

    try {
      await criarDoacao({
        id_doador: Number(doadorSelect.value),
        observacao: document.querySelector("#observacao").value,
        itens: [
          {
            id_item: Number(itemSelect.value),
            quantidade: Number(document.querySelector("#quantidade").value),
          },
        ],
      });

      alert("Doação cadastrada com sucesso!");
      evento.target.reset();
      await carregarDoacoes();
    } catch (erro) {
      alert(erro.message);
    }
  });

  async function carregarDoacoes() {
    try {
      const doacoes = await listarDoacoes();

      lista.innerHTML = "";

      if (doacoes.length === 0) {
        lista.textContent = "Nenhuma doação cadastrada.";
        return;
      }

      doacoes.forEach((doacao) => {
        const elemento = document.createElement("div");
        elemento.className = "status";
        elemento.textContent = `Doador: ${doacao.nome_doador} | Item: ${doacao.nome_item || "Sem item"} | Quantidade: ${doacao.quantidade || 0}`;

        lista.append(elemento);
      });
    } catch (erro) {
      lista.textContent = erro.message;
    }
  }

  await carregarDoacoes();
}
