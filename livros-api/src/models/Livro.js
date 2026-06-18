const mongoose = require("mongoose");

const livroSchema = new mongoose.Schema(
  {
    titulo: {
      type: String,
      required: [true, "O título é obrigatório"],
      trim: true,
    },
    autor: {
      type: String,
      required: [true, "O autor é obrigatório"],
      trim: true,
    },
    genero: {
      type: String,
      trim: true,
      default: "Não informado",
    },
    anoPublicacao: {
      type: Number,
    },
    lido: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Livro", livroSchema);
