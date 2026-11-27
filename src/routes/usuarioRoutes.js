const express = require("express");

const router = express.Router();

const usuarioCtrl = require("../controller/usuarioCtrl");

router.post("/", usuarioCtrl.cadastrar);

router.post("/login", usuarioCtrl.login);

router.post("/logout", usuarioCtrl.logout);

module.exports = router;