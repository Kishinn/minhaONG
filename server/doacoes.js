import express from "express";
import pool from "./database.js";

const router = express.Router();

// Listar doações com seus itens
router.get("/", async (req, res) => {
  try {
    const [doacoes] = await pool.query(`
      SELECT
        d.id_doacao,
        d.id_doador,
        d.data_doacao,
        d.observacao,
        doador.nome AS nome_doador,
        i.id_item,
        i.nome AS nome_item,
        di.quantidade
      FROM doacao d
      INNER JOIN doador
        ON d.id_doador = doador.id_doador
      LEFT JOIN doacao_item di
        ON d.id_doacao = di.id_doacao
      LEFT JOIN item i
        ON di.id_item = i.id_item
      ORDER BY d.data_doacao DESC
    `);

    res.json(doacoes);
  } catch (erro) {
    console.error("Erro ao buscar doações:", erro);
    res.status(500).json({ erro: "Erro ao buscar doações." });
  }
});

// Cadastrar doação com itens
router.post("/", async (req, res) => {
  const { id_doador, data_doacao, observacao, itens } = req.body;

  if (!id_doador || !Array.isArray(itens) || itens.length === 0) {
    return res.status(400).json({
      erro: "Informe o doador e pelo menos um item.",
    });
  }

  const conexao = await pool.getConnection();

  try {
    await conexao.beginTransaction();

    const [resultado] = await conexao.query(
      `INSERT INTO doacao (id_doador, data_doacao, observacao)
       VALUES (?, ?, ?)`,
      [id_doador, data_doacao || new Date(), observacao || null],
    );

    const idDoacao = resultado.insertId;

    for (const item of itens) {
      const quantidade = Number(item.quantidade);

      if (!Number.isFinite(quantidade) || quantidade <= 0) {
        throw new Error("A quantidade dos itens deve ser maior que zero.");
      }

      await conexao.query(
        `INSERT INTO doacao_item (id_doacao, id_item, quantidade)
         VALUES (?, ?, ?)`,
        [idDoacao, item.id_item, quantidade],
      );
    }

    await conexao.commit();

    res.status(201).json({
      mensagem: "Doação cadastrada com sucesso!",
      id_doacao: idDoacao,
    });
  } catch (erro) {
    await conexao.rollback();
    console.error("Erro ao cadastrar doação:", erro);
    res.status(400).json({ erro: erro.message });
  } finally {
    conexao.release();
  }
});

export default router;
