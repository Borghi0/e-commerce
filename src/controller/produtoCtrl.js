const produtoModel = require("../model/produto");

function criarErro(status, mensagem) {
    const erro = new Error(mensagem);

    erro.status = status;
    erro.mensagem = mensagem;

    return erro;
}

class ProdutoCtrl {
    async criar(req, res, next){
        try{
            const nome = req.body.nome;
            const descricao = req.body.descricao;
            const preco = req.body.preco;
            const quantidade = req.body.quantidade;
            const categoriaId = req.body.categoriaId;
            const vendedorId = req.body.vendedorId;

            if(!nome || typeof nome !== "string" || !nome.trim()){
                throw criarErro(400, "O nome do produto é obrigatório.");
            }

            if(preco === undefined || preco === null || preco === "" || !Number.isFinite(Number(preco)) || Number(preco) < 0){
                throw criarErro(400, "O preço do produto deve ser um número maior ou igual a zero.");
            }

            if(quantidade === undefined || quantidade === null || quantidade === "" || !Number.isInteger(Number(quantidade)) || Number(quantidade) < 0){
                throw criarErro(400, "A quantidade deve ser um número inteiro maior ou igual a zero.");
            }

            const produto = await produtoModel.criar({
                nome: nome.trim(),
                descricao: descricao || "",
                preco: Number(preco),
                quantidade: Number(quantidade),
                categoriaId: categoriaId,
                vendedorId: vendedorId
            });

            return res.status(201).json(produto);

        }catch(erro){
            next(erro);
        }
    }

    async listar(req, res, next){
        try{
            const produtos = await produtoModel.listar();
            return res.status(200).json(produtos);
        }catch(erro){
            next(erro);
        }
    }

    async buscarPorId(req, res, next) {
        try{
            const produto = await produtoModel.buscarPorId(
                req.params.id
            );

            if(!produto){
                throw criarErro(404, "Produto não encontrado.");
            }

            return res.status(200).json(produto);
        }catch(erro){
            next(erro);
        }
    }

    async atualizar(req, res, next){
        try{
            const nome = req.body.nome;
            const descricao = req.body.descricao;
            const preco = req.body.preco;
            const quantidade = req.body.quantidade;
            const categoriaId = req.body.categoriaId;
            const vendedorId = req.body.vendedorId;

            if(!nome || typeof nome !== "string" || !nome.trim()){
                throw criarErro(400, "O nome do produto é obrigatório.");
            }

            if(preco === undefined || preco === null || preco === "" || !Number.isFinite(Number(preco)) || Number(preco) < 0){
                throw criarErro(400, "O preço do produto deve ser um número maior ou igual a zero.");
            }

            if(quantidade === undefined || quantidade === null || quantidade === "" || !Number.isInteger(Number(quantidade)) || Number(quantidade) < 0){
                throw criarErro(400, "A quantidade deve ser um número inteiro maior ou igual a zero.");
            }

            const produto = await produtoModel.atualizar(
                req.params.id,
                {
                    nome: nome.trim(),
                    descricao: descricao || "",
                    preco: Number(preco),
                    quantidade: Number(quantidade),
                    categoriaId: categoriaId,
                    vendedorId: vendedorId
                }
            );

            if(!produto){
                throw criarErro(404, "Produto não encontrado.");
            }

            return res.status(200).json(produto);
        }catch(erro){
            next(erro);
        }
    }

    async excluir(req, res, next){
        try{
            const excluido = await produtoModel.excluir(req.params.id);

            if(!excluido){
                throw criarErro(404, "Produto não encontrado.");
            }

            return res.status(200).json({
                mensagem: "Produto excluído com sucesso."
            });
        }catch(erro){
            next(erro);
        }
    }
}

module.exports = new ProdutoCtrl();