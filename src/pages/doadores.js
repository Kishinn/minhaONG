import { listarDoadores, criarDoador, atualizarDoador, excluirDoador } from "../api.js";

export async function renderizarDoadores() {
  const app = document.querySelector("#tela-doadores");

  app.innerHTML = `
    <section class="container">
      <h2>Cadastro de Doadores</h2>

      <form id="form-doador">
        <input type="hidden" id="id-doador-edicao">
        <label for="nome">Nome:</label>
        <input id="nome" type="text" required placeholder="Nome do doador">

        <label for="email">E-mail:</label>
        <input id="email" type="email" placeholder="E-mail">

        <label for="telefone">Telefone:</label>
        <input id="telefone" type="text" placeholder="Telefone">

        <button type="submit" id="btn-salvar">Cadastrar doador</button>
        <button type="button" id="btn-cancelar" hidden>Cancelar edição</button>
      </form>

      <p id="mensagem" role="status"></p>

      <h2>Doadores cadastrados</h2>
      <div id="lista-doadores">Carregando...</div>
    </section>
  `;

  const form = document.querySelector("#id-doador-edicao");
  const lista = document.querySelector("#lista-doadores");
  const mensagem = document.querySelector("#mensagem");
  const campoId = document.querySelector("#id-doador");
  const btnSalvar = document.querySelector("#btn-salvar");
  const btnCancelar = document.querySelector("#btn-cancelar");

  async function carregarDoadores() {
    try {
      const doadores = await listarDoadores();

      lista.innerHTML = "";

      if (doadores.length === 0) {
        lista.textContent = "Nenhum doador cadastrado.";
        return;
      }

      doadores.forEach((doador) => {
        const item = document.createElement("div");
        item.className = "status";

        const titulo = document.createElement("h3");
        titulo.textContent = doador.nome;

        const contato = document.createElement("p");
        contato.textContent =
          `E-mail: ${doador.email || "Não informado"} | ` +
          `Telefone: ${doador.telefone || "Não informado"}`;

        const editar = document.createElement("button");
        editar.textContent = "Editar";
        editar.addEventListener("click", () => {
          campoId.value = doador.id_doador;
          document.querySelector("#nome").value = doador.nome;
          document.querySelector("#email").value = doador.email || "";
          document.querySelector("#telefone").value = doador.telefone || "";
          btnSalvar.textContent = "Salvar alterações";
          btnCancelar.hidden = false;
          mensagem.textContent = "Editando doador.";
        });

        const excluir = document.createElement("button");
        excluir.textContent = "Excluir";
        excluir.addEventListener("click", async () => {
          if (!confirm(`Deseja excluir ${doador.nome}?`)) return;

          try {
            await excluirDoador(doador.id_doador);
            mensagem.textContent = "Doador excluído com sucesso!";
            await carregarDoadores();
          } catch (erro) {
            mensagem.textContent = erro.message;
          }
        });

        item.append(titulo, contato, editar, excluir);
        lista.append(item);
      });
    } catch (erro) {
      lista.textContent = erro.message;
    }
  }

  form.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const doador = {
      nome: document.querySelector("#nome").value.trim(),
      email: document.querySelector("#email").value.trim(),
      telefone: document.querySelector("#telefone").value.trim(),
    };

    try {
      if (campoId.value) {
        await atualizarDoador(campoId.value, doador);
        mensagem.textContent = "Doador atualizado com sucesso!";
      } else {
        await criarDoador(doador);
        mensagem.textContent = "Doador cadastrado com sucesso!";
      }

      form.reset();
      campoId.value = "";
      btnSalvar.textContent = "Cadastrar doador";
      btnCancelar.hidden = true;

      await carregarDoadores();
    } catch (erro) {
      mensagem.textContent = erro.message;
    }
  });

  btnCancelar.addEventListener("click", () => {
    form.reset();
    campoId.value = "";
    btnSalvar.textContent = "Cadastrar doador";
    btnCancelar.hidden = true;
    mensagem.textContent = "";
  });

  await carregarDoadores();
}
