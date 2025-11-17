const mongoose = require("mongoose");

const ProdutoSchema = new mongoose.Schema({
    nome: String,
    preco: Number,
    estoque: { type: Number, default: 0 },
    fornecedorId: { type: mongoose.Schema.Types.ObjectId, ref: "Fornecedor" }
});

module.exports = mongoose.model("Produto", ProdutoSchema);