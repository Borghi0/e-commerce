const bcrypt = require("bcrypt");

const usuarioModel = require("../model/usuario");

function criarErro(status, mensagem) {
    const erro = new Error(mensagem);

    erro.status = status;
    erro.mensagem = mensagem;

    return erro;
}

class UsuarioCtrl {
    async cadastrar(req, res, next) {
        try {
            const {nome, email, senha} = req.body;

            if(!nome || !email || !senha){
                throw criarErro(400, "Nome, e-mail e senha são obrigatórios.");
            }

            if(typeof nome !== "string" || !nome.trim()){
                throw criarErro(400, "O nome deve ser um texto válido.");
            }

            if(typeof email !== "string" || !email.trim()){
                throw criarErro(400, "O e-mail deve ser um texto válido.");
            }

            if(typeof senha !== "string"){
                throw criarErro(400, "A senha deve ser um texto válido.");
            }

            const emailNormalizado = email.trim().toLowerCase();

            if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailNormalizado)){
                throw criarErro(400, "Informe um e-mail válido.");
            }

            if(senha.length < 6){
                throw criarErro(400, "A senha deve possuir pelo menos 6 caracteres.");
            }

            const usuarioExistente = await usuarioModel.buscarPorEmail(emailNormalizado);

            if(usuarioExistente){
                throw criarErro(409, "Este e-mail já está cadastrado.");
            }

            const senhaHash = await bcrypt.hash(senha, 10);

            const usuario = await usuarioModel.criar({
                nome: nome.trim(),
                email: emailNormalizado,
                senha: senhaHash
            });

            return res.status(201).json({
                mensagem: "Usuário cadastrado com sucesso!",
                usuario: {
                    id: usuario._id,
                    nome: usuario.nome,
                    email: usuario.email
                }
            });
        } catch(erro) {
            next(erro);
        }
    }

    async login(req, res, next) {
        try {
            const {email, senha} = req.body;

            if(!email || !senha){
                throw criarErro(400, "E-mail e senha são obrigatórios.");
            }

            if(typeof email !== "string" || typeof senha !== "string"){
                throw criarErro(400, "E-mail e senha devem ser textos válidos.");
            }

            const usuario = await usuarioModel.buscarPorEmail(email);

            if(!usuario){
                throw criarErro(401, "E-mail ou senha incorretos.");
            }

            const senhaCorreta = await bcrypt.compare(senha, usuario.senha);

            if(!senhaCorreta){
                throw criarErro(401, "E-mail ou senha incorretos.");
            }

            req.session.usuario = {
                id: usuario._id.toString(),
                nome: usuario.nome,
                email: usuario.email
            };

            return res.status(200).json({
                mensagem: "Login realizado com sucesso!",
                usuario: req.session.usuario
            });
        } catch(erro) {
            next(erro);
        }
    }

    async logout(req, res, next) {
        try {
            req.session.destroy((erro) => {
                if(erro){
                    return next(erro);
                }

                res.clearCookie("connect.sid");

                return res.status(200).json({mensagem: "Logout realizado com sucesso!"});
            });
        } catch(erro) {
            next(erro);
        }
    }
}

module.exports = new UsuarioCtrl();