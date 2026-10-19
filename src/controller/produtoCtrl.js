const produtoModel = require("../model/produto");
const registrarErro = require("../logger");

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
                registrarErro("Validação", "Falha ao inserir produto", 'Campo "nome" obrigatório');
                return res.status(400).json({erro: "O nome do produto é obrigatório."});
            }

            if(preco === undefined || preco === null || preco === "" || !Number.isFinite(Number(preco)) || Number(preco) < 0){
                registrarErro("Validação", "Falha ao inserir produto", 'Campo "preço" obrigatório ou inválido');
                return res.status(400).json({erro: "O preço do produto deve ser um número maior ou igual a zero."});
            }

            if(quantidade === undefined || quantidade === null || quantidade === "" || !Number.isInteger(Number(quantidade)) || Number(quantidade) < 0){
                registrarErro("Validação", "Falha ao inserir produto", 'Campo "quantidade" obrigatório ou inválido');
                return res.status(400).json({erro: "A quantidade deve ser um número inteiro maior ou igual a zero."});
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
            registrarErro(erro.name, "Falha ao inserir produto", erro.message);
            next(erro);
        }
    }

    async listar(req, res, next){
        try{
            const produtos = await produtoModel.listar();
            return res.status(200).json(produtos);
        }catch(erro){
            registrarErro(erro.name, "Falha ao listar produtos", erro.message);
            next(erro);
        }
    }

    async buscarPorId(req, res, next) {
        try{
            const produto = await produtoModel.buscarPorId(
                req.params.id
            );

            if(!produto){
                registrarErro("Consulta", "Falha ao buscar produto por ID", 'Produto não encontrado');
                return res.status(404).json({erro: "Produto não encontrado."});
            }

            return res.status(200).json(produto);
        }catch(erro){
            registrarErro(erro.name, "Falha ao buscar produto por ID", erro.message);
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
                registrarErro("Validação", "Falha ao atualizar produto", 'Campo "nome" obrigatório');
                return res.status(400).json({erro: "O nome do produto é obrigatório."});
            }

            if(preco === undefined || preco === null || preco === "" || !Number.isFinite(Number(preco)) || Number(preco) < 0){
                registrarErro("Validação", "Falha ao atualizar produto", 'Campo "preço" obrigatório ou inválido');
                return res.status(400).json({erro: "O preço do produto deve ser um número maior ou igual a zero."});
            }

            if(quantidade === undefined || quantidade === null || quantidade === "" || !Number.isInteger(Number(quantidade)) || Number(quantidade) < 0){
                registrarErro("Validação", "Falha ao atualizar produto", 'Campo "quantidade" obrigatório ou inválido');
                return res.status(400).json({erro: "A quantidade deve ser um número inteiro maior ou igual a zero."});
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
                registrarErro("Consulta", "Falha ao atualizar produto", "Produto não encontrado");
                return res.status(404).json({erro: "Produto não encontrado."});
            }

            return res.status(200).json(produto);
        }catch(erro){
            registrarErro(erro.name, "Falha ao atualizar produto", erro.message);
            next(erro);
        }
    }

    async excluir(req, res, next){
        try{
            const excluido = await produtoModel.excluir(req.params.id);

            if(!excluido){
                registrarErro("Consulta", "Falha ao excluir produto", "Produto não encontrado");
                return res.status(404).json({erro: "Produto não encontrado."});
            }

            return res.status(200).json({
                mensagem: "Produto excluído com sucesso."
            });
        }catch(erro){
            registrarErro(erro.name, "Falha ao excluir produto", erro.message);
            next(erro);
        }
    }
}

module.exports = new ProdutoCtrl();