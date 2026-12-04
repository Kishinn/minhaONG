import "dotenv/config";
import express from "express";
import { testarConexao } from "./database.js";
import pool from "./database.js";
import itensRouter from "./itens.js";
import doacoesRouter from "./doacoes.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use("/api/itens", itensRouter);
app.use("/api/doacoes", doacoesRouter);
app.get("/api/teste3", (req, res) => {
  res.send("SERVIDOR ATUALIZADO!");
});
console.log(
  "ROTAS REGISTRADAS:",
  app._router?.stack?.map((r) => r.route?.path || r.regexp?.toString()),
);
console.log("ARQUIVO DOACOES IMPORTADO:", typeof doacoesRouter);
app.get("/api/teste2", (req, res) => {
  res.send("TESTE 2 FUNCIONOU!");
});
console.log("ROTA DE DOAÇÕES CARREGADA");
app.get("/api/teste", (req, res) => {
  res.json({ mensagem: "Rota funcionando!" });
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    data: new Date().toLocaleString("pt-BR"),
  });
});

app.post("/api/doadores", async (req, res) => {
  try {
    const { nome, email, telefone } = req.body;

    if (!nome) {
      return res.status(400).json({
        erro: "O nome do doador é obrigatório.",
      });
    }

    const [resultado] = await pool.execute(
      "INSERT INTO doador (nome, email, telefone) VALUES (?, ?, ?)",
      [nome, email || null, telefone || null],
    );

    res.status(201).json({
      mensagem: "Doador cadastrado com sucesso!",
      id: resultado.insertId,
    });
  } catch (erro) {
    res.status(500).json({
      erro: erro.message,
    });
  }
});
app.get("/api/doadores", async (req, res) => {
  try {
    const [doadores] = await pool.execute("SELECT * FROM doador ORDER BY id_doador DESC");

    res.json(doadores);
  } catch (erro) {
    res.status(500).json({
      erro: erro.message,
    });
  }
});

app.put("/api/doadores/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { nome, email, telefone } = req.body;

    if (!nome) {
      return res.status(400).json({
        erro: "O nome do doador é obrigatório.",
      });
    }

    const [resultado] = await pool.execute(
      "UPDATE doador SET nome = ?, email = ?, telefone = ? WHERE id_doador = ?",
      [nome, email || null, telefone || null, id],
    );

    if (resultado.affectedRows === 0) {
      return res.status(404).json({
        erro: "Doador não encontrado.",
      });
    }

    res.json({
      mensagem: "Doador atualizado com sucesso!",
    });
  } catch (erro) {
    res.status(500).json({
      erro: erro.message,
    });
  }
});
app.delete("/api/doadores/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const [resultado] = await pool.execute("DELETE FROM doador WHERE id_doador = ?", [id]);

    if (resultado.affectedRows === 0) {
      return res.status(404).json({
        erro: "Doador não encontrado.",
      });
    }

    res.json({
      mensagem: "Doador excluído com sucesso!",
    });
  } catch (erro) {
    res.status(500).json({
      erro: erro.message,
    });
  }
});

app.listen(PORT, async () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
  await testarConexao();
});
