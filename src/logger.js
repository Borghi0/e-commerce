const fs = require("fs");
const path = require("path");

const caminhoErrors = path.join(__dirname, "../logs/errors.log");

const diretorioLogs = path.dirname(caminhoErrors);

if(!fs.existsSync(diretorioLogs)) fs.mkdirSync(diretorioLogs, {recursive: true});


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