const fs = require("fs");
const path = require("path");

const caminhoErrors = path.join(__dirname, "../logs/errors.log");

function registrarErro(tipo, operacao, mensagem) {
    const data = new Date().toLocaleString("pt-BR");

    const registro =
        `[${data}]\n` +
        `TIPO: ${tipo}\n` +
        `ERRO: ${operacao}\n` +
        `MENSAGEM: ${mensagem}\n\n`;

    fs.appendFileSync(caminhoErrors, registro, "utf-8");
}

module.exports = registrarErro;