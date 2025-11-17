const mongoose = require("mongoose");

const EntradaEstoqueSchema = new mongoose.Schema({
    quantidade: Number,
    data: { type: Date, default: Date.now },
    produtoId: { type: mongoose.Schema.Types.ObjectId, ref: "Produto" }
});

module.exports = mongoose.model("EntradaEstoque", EntradaEstoqueSchema);