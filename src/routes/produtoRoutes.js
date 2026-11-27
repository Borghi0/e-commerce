const express = require("express");

const router = express.Router();

const produtoCtrl = require("../controller/produtoCtrl");

router.post("/", produtoCtrl.criar);

router.get("/", produtoCtrl.listar);

router.get("/:id", produtoCtrl.buscarPorId);

router.post("/:id", produtoCtrl.atualizar);

router.post("/:id/excluir", produtoCtrl.excluir);

module.exports = router;