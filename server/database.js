import mysql from "mysql2/promise";
import "dotenv/config";

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "minha_ong",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

export default pool;

export async function testarConexao() {
  try {
    const conexao = await pool.getConnection();
    console.log("Conexão com MySQL realizada com sucesso!");
    conexao.release();
  } catch (erro) {
    console.error("Erro ao conectar ao MySQL:", erro.message);
  }
}
