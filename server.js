const express = require("express");
const app = express();
const connectDB = require("./config/database");

app.use(express.json());

app.use("/fornecedores", require("./fornecedorRoutes"));
app.use("/produtos", require("./produtoRoutes"));
app.use("/entradas", require("./EntradaEstoqueRoutes"));


connectDB();

app.listen(3000, () => console.log("Servidor rodando na porta 3000"));