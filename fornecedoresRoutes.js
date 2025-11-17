const express = require("express");
const router = express.Router();
const Fornecedor = require("../models/Fornecedor");

router.post("/", async (req, res) => {
    const fornecedor = await Fornecedor.create(req.body);
    res.json(fornecedor);
});


router.get("/", async (req, res) => {
    const fornecedores = await Fornecedor.find();
    res.json(fornecedores);
});

router.get("/:id", async (req, res) => {
    const fornecedor = await Fornecedor.findById(req.params.id);
    res.json(fornecedor);
});

router.put("/:id", async (req, res) => {
    await Fornecedor.findByIdAndUpdate(req.params.id, req.body);
    res.json({ message: "Fornecedor atualizado!" });
});


router.delete("/:id", async (req, res) => {
    await Fornecedor.findByIdAndDelete(req.params.id);
    res.json({ message: "Fornecedor removido!" });
});

module.exports = router;