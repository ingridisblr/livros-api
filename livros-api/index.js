require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./src/config/db");
const livroRoutes = require("./src/routes/livroRoutes");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Conecta ao banco de dados
connectDB();

// Rota de teste
app.get("/", (req, res) => {
  res.json({ mensagem: "API de Livros funcionando!" });
});

// Rotas do CRUD
app.use("/api/livros", livroRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
