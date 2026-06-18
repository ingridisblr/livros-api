const Livro = require("../models/Livro");

// GET /api/livros - Lista todos os livros
const listarLivros = async (req, res) => {
  try {
    const livros = await Livro.find().sort({ createdAt: -1 });
    res.status(200).json(livros);
  } catch (error) {
    res.status(500).json({ erro: "Erro ao buscar livros", detalhes: error.message });
  }
};

// GET /api/livros/:id - Busca um livro pelo id
const buscarLivroPorId = async (req, res) => {
  try {
    const livro = await Livro.findById(req.params.id);
    if (!livro) {
      return res.status(404).json({ erro: "Livro não encontrado" });
    }
    res.status(200).json(livro);
  } catch (error) {
    res.status(500).json({ erro: "Erro ao buscar livro", detalhes: error.message });
  }
};

// POST /api/livros - Cria um novo livro
const criarLivro = async (req, res) => {
  try {
    const { titulo, autor, genero, anoPublicacao, lido } = req.body;

    const novoLivro = new Livro({ titulo, autor, genero, anoPublicacao, lido });
    const livroSalvo = await novoLivro.save();

    res.status(201).json(livroSalvo);
  } catch (error) {
    res.status(400).json({ erro: "Erro ao criar livro", detalhes: error.message });
  }
};

// PUT /api/livros/:id - Atualiza um livro existente
const atualizarLivro = async (req, res) => {
  try {
    const livroAtualizado = await Livro.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!livroAtualizado) {
      return res.status(404).json({ erro: "Livro não encontrado" });
    }

    res.status(200).json(livroAtualizado);
  } catch (error) {
    res.status(400).json({ erro: "Erro ao atualizar livro", detalhes: error.message });
  }
};

// DELETE /api/livros/:id - Remove um livro
const excluirLivro = async (req, res) => {
  try {
    const livroExcluido = await Livro.findByIdAndDelete(req.params.id);

    if (!livroExcluido) {
      return res.status(404).json({ erro: "Livro não encontrado" });
    }

    res.status(200).json({ mensagem: "Livro excluído com sucesso" });
  } catch (error) {
    res.status(500).json({ erro: "Erro ao excluir livro", detalhes: error.message });
  }
};

module.exports = {
  listarLivros,
  buscarLivroPorId,
  criarLivro,
  atualizarLivro,
  excluirLivro,
};
