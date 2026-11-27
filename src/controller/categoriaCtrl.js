const categoriaModel = require("../model/categoria");

function criarErro(status, mensagem) {
    const erro = new Error(mensagem);

    erro.status = status;
    erro.mensagem = mensagem;

    return erro;
}

class CategoriaCtrl {
    async criar(req, res, next){
        try{
            const nome = req.body.nome;
            const descricao = req.body.descricao;

            if(!nome || !nome.trim()){
                throw criarErro(400, "O nome da categoria é obrigatório.");
            }

            const categoria = await categoriaModel.criar({
                nome: nome.trim(),
                descricao: descricao || ""
            });

            return res.status(201).json(categoria);

        }catch(erro){
            next(erro);
        }
    }

    async listar(req, res, next){
        try{
            const categorias = await categoriaModel.listar();
            return res.status(200).json(categorias);
        }catch(erro){
            next(erro);
        }
    }

    async buscarPorId(req, res, next) {
        try{
            const categoria = await categoriaModel.buscarPorId(
                req.params.id
            );

            if(!categoria){
                throw criarErro(404, "Categoria não encontrada.");
            }

            return res.status(200).json(categoria);
        }catch(erro){
            next(erro);
        }
    }

    async atualizar(req, res, next){
        try{
            const nome = req.body.nome;
            const descricao = req.body.descricao;

            if(!nome || !nome.trim()){
                throw criarErro(400, "O nome da categoria é obrigatório.");
            }

            const categoria = await categoriaModel.atualizar(
                req.params.id,
                {nome: nome.trim(), descricao: descricao || ""}
            );

            if(!categoria){
                throw criarErro(404, "Categoria não encontrada.");
            }

            return res.status(200).json(categoria);
        }catch(erro){
            next(erro);
        }
    }

    async excluir(req, res, next){
        try{
            const excluida = await categoriaModel.excluir(req.params.id);

            if(!excluida){
                throw criarErro(404, "Categoria não encontrada.");
            }

            return res.status(200).json({
                mensagem: "Categoria excluída com sucesso."
            });
        }catch(erro){
            next(erro);
        }
    }
}

module.exports = new CategoriaCtrl();