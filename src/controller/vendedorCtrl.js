const vendedorModel = require("../model/vendedor");

function criarErro(status, mensagem) {
    const erro = new Error(mensagem);

    erro.status = status;
    erro.mensagem = mensagem;

    return erro;
}

class VendedorCtrl {
    async criar(req, res, next){
        try{
            const nome = req.body.nome;
            const email = req.body.email;
            const telefone = req.body.telefone;

            if(!nome || typeof nome !== "string" || !nome.trim()){
                throw criarErro(400, "O nome do vendedor é obrigatório.");
            }

            if(!email || typeof email !== "string" || !email.trim()){
                throw criarErro(400, "O e-mail do vendedor é obrigatório.");
            }

            const vendedor = await vendedorModel.criar({
                nome: nome.trim(),
                email: email.trim(),
                telefone: telefone || ""
            });

            return res.status(201).json(vendedor);

        }catch(erro){
            next(erro);
        }
    }

    async listar(req, res, next){
        try{
            const vendedores = await vendedorModel.listar();
            return res.status(200).json(vendedores);
        }catch(erro){
            next(erro);
        }
    }

    async buscarPorId(req, res, next) {
        try{
            const vendedor = await vendedorModel.buscarPorId(
                req.params.id
            );

            if(!vendedor){
                throw criarErro(404, "Vendedor não encontrado.");
            }

            return res.status(200).json(vendedor);
        }catch(erro){
            next(erro);
        }
    }

    async atualizar(req, res, next){
        try{
            const nome = req.body.nome;
            const email = req.body.email;
            const telefone = req.body.telefone;

            if(!nome || typeof nome !== "string" || !nome.trim()){
                throw criarErro(400, "O nome do vendedor é obrigatório.");
            }

            if(!email || typeof email !== "string" || !email.trim()){
                throw criarErro(400, "O e-mail do vendedor é obrigatório.");
            }

            const vendedor = await vendedorModel.atualizar(
                req.params.id,
                {
                    nome: nome.trim(),
                    email: email.trim(),
                    telefone: telefone || ""
                }
            );

            if(!vendedor){
                throw criarErro(404, "Vendedor não encontrado.");
            }

            return res.status(200).json(vendedor);
        }catch(erro){
            next(erro);
        }
    }

    async excluir(req, res, next){
        try{
            const excluido = await vendedorModel.excluir(req.params.id);

            if(!excluido){
                throw criarErro(404, "Vendedor não encontrado.");
            }

            return res.status(200).json({
                mensagem: "Vendedor excluído com sucesso."
            });
        }catch(erro){
            next(erro);
        }
    }
}

module.exports = new VendedorCtrl();