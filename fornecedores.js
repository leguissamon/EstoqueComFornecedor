const mongoose = require("mongoose");

const FornecedorSchema = new mongoose.Schema({
    nome: String,
    cnpj: String,
    telefone: String
});

module.exports = mongoose.model("Fornecedor", FornecedorSchema);