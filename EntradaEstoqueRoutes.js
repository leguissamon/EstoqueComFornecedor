const express = require("express");
const router = express.Router();
const EntradaEstoque = require("../models/EntradaEstoque");
const Produto = require("../models/Produto");


router.post("/", async (req, res) => {
    const entrada = await EntradaEstoque.create(req.body);

   
    const produto = await Produto.findById(req.body.produtoId);
    produto.estoque += req.body.quantidade;
    await produto.save();

    res.json({ message: "Entrada registrada!", entrada });
});


router.get("/", async (req, res) => {
    const entradas = await EntradaEstoque.find().populate("produtoId");
    res.json(entradas);
});


router.get("/:id", async (req, res) => {
    const entrada = await EntradaEstoque.findById(req.params.id).populate("produtoId");
    res.json(entrada);
});


router.put("/:id", async (req, res) => {
    await EntradaEstoque.findByIdAndUpdate(req.params.id, req.body);
    res.json({ message: "Entrada atualizada!" });
});


router.delete("/:id", async (req, res) => {
    await EntradaEstoque.findByIdAndDelete(req.params.id);
    res.json({ message: "Entrada removida!" });
});

module.exports = router;