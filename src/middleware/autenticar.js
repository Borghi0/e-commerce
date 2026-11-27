function autenticar(req, res, next) {
    if(!req.session.usuario){
        const erro = new Error("Você precisa estar autenticado para acessar este recurso.");

        erro.status = 401;
        erro.mensagem = erro.message;

        return next(erro);
    }
    next();
}

module.exports = autenticar;