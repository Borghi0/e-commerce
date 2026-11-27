const registrarErro = require("../logger");

function tratarErro(erro, req, res, next) {
    if(res.headersSent){
        return next(erro);
    }

    const status = erro.status || erro.statusCode || 500;

    try {
        registrarErro(
            erro.name || "Erro",
            `${req.method} ${req.originalUrl}`,
            erro.message || "Erro sem mensagem."
        );
    } catch(erroLog) {
        console.error("Erro ao registrar log:", erroLog);
    }

    if(status >= 400 && status < 500){
        return res.status(status).json({
            erro: erro.mensagem || "Não foi possível processar a requisição."
        });
    }

    return res.status(500).json({
        erro: "Ocorreu um erro interno no servidor."
    });
}

module.exports = tratarErro;