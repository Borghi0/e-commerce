const express = require("express");

const router = express.Router();

const categoriaCtrl = require("../controller/categoriaCtrl");

router.post("/", categoriaCtrl.criar);

router.get("/", categoriaCtrl.listar);

router.get("/:id", categoriaCtrl.buscarPorId);

router.post("/:id", categoriaCtrl.atualizar);

router.post("/:id/excluir", categoriaCtrl.excluir);

module.exports = router;