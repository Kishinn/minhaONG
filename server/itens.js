import express from "express";
import pool from "./database.js";

const router = express.Router();

// Listar todos os itens com suas categorias
router.get("/", async (req, res) => {
  try {
    const [itens] = await pool.query(`
      SELECT
        item.id_item,
        item.nome,
        item.unidade,
        categoria.nome AS categoria
      FROM item
      INNER JOIN categoria
        ON item.id_categoria = categoria.id_categoria
      ORDER BY item.nome
    `);

    res.json(itens);
  } catch (erro) {
    console.error("Erro ao buscar itens:", erro);
    res.status(500).json({ erro: "Erro ao buscar itens." });
  }
});

export default router;
