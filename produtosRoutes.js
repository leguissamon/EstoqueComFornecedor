const express = require("express");
const router = express.Router();
const Produto = require("../models/Produto");


router.post("/", async (req, res) => {
    const produto = await Produto.create(req.body);
    res.json(produto);
});

router.get("/", async (req, res) => {
    const produtos = await Produto.find().populate("fornecedorId");
    res.json(produtos);
});

router.get("/:id", async (req, res) => {
    const produto = await Produto.findById(req.params.id).populate("fornecedorId");
    res.json(produto);
});

router.put("/:id", async (req, res) => {
    await Produto.findByIdAndUpdate(req.params.id, req.body);
    res.json({ message: "Produto atualizado!" });
});


router.delete("/:id", async (req, res) => {
    await Produto.findByIdAndDelete(req.params.id);
    res.json({ message: "Produto removido!" });
});

module.exports = router;