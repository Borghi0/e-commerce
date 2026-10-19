const categoriaModel = require("../model/categoria");
const registrarErro = require("../logger");

class CategoriaCtrl {
    async criar(req, res, next){
        try{
            const nome = req.body.nome;
            const descricao = req.body.descricao;

            if(!nome || !nome.trim()){
                registrarErro("Validação", "Falha ao inserir categoria", 'Campo "nome" obrigatório');
                return res.status(400).json({erro: "O nome da categoria é obrigatório."});
            }

            const categoria = await categoriaModel.criar({
                nome: nome.trim(),
                descricao: descricao || ""
            });

            return res.status(201).json(categoria);

        }catch(erro){
            registrarErro(erro.name, "Falha ao inserir categoria", erro.message);
            next(erro);
        }
    }

    async listar(req, res, next){
        try{
            const categorias = await categoriaModel.listar();
            return res.status(200).json(categorias);
        }catch(erro){
            registrarErro(erro.name, "Falha ao listar categorias", erro.message);
            next(erro);
        }
    }

    async buscarPorId(req, res, next) {
        try{
            const categoria = await categoriaModel.buscarPorId(
                req.params.id
            );

            if(!categoria){
                registrarErro("Consulta", "Falha ao buscar categoria por ID", 'Categoria não encontrada');
                return res.status(404).json({erro: "Categoria não encontrada."});
            }

            return res.status(200).json(categoria);
        }catch(erro){
            registrarErro(erro.name, "Falha ao buscar categoria por ID", erro.message);
            next(erro);
        }
    }

    async atualizar(req, res, next){
        try{
            const nome = req.body.nome;
            const descricao = req.body.descricao;

            if(!nome || !nome.trim()){
                registrarErro("Validação", "Falha ao atualizar categoria", 'Campo "nome" obrigatório');
                return res.status(400).json({erro: "O nome da categoria é obrigatório."});
            }

            const categoria = await categoriaModel.atualizar(
                req.params.id,
                {nome: nome.trim(), descricao: descricao || ""}
            );

            if(!categoria){
                registrarErro("Consulta", "Falha ao atualizar categoria", "Categoria não encontrada");
                return res.status(404).json({erro: "Categoria não encontrada."});
            }

            return res.status(200).json(categoria);
        }catch(erro){
            registrarErro(erro.name, "Falha ao atualizar categoria", erro.message);
            next(erro);
        }
    }

    async excluir(req, res, next){
        try{
            const excluida = await categoriaModel.excluir(req.params.id);

            if(!excluida){
                registrarErro("Consulta", "Falha ao excluir categoria", "Categoria não encontrada");
                return res.status(404).json({erro: "Categoria não encontrada."});
            }

            return res.status(200).json({
                mensagem: "Categoria excluída com sucesso."
            });
        }catch(erro){
            registrarErro(erro.name, "Falha ao excluir categoria", erro.message);
            next(erro);
        }
    }
}

module.exports = new CategoriaCtrl();