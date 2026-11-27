const express = require("express");

const router = express.Router();

const vendedorCtrl = require("../controller/vendedorCtrl");

router.post("/", vendedorCtrl.criar);

router.get("/", vendedorCtrl.listar);

router.get("/:id", vendedorCtrl.buscarPorId);

router.post("/:id", vendedorCtrl.atualizar);

router.post("/:id/excluir", vendedorCtrl.excluir);

module.exports = router;