import "dotenv/config";
import express from "express";
import { testarConexao } from "./database.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use("/api/itens", itensRouter);

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    data: new Date().toLocaleString("pt-BR"),
  });
});
import pool from "./database.js";
import itensRouter from "./itens.js";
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
