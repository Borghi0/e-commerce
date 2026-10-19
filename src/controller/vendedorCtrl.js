const vendedorModel = require("../model/vendedor");
const registrarErro = require("../logger");

class VendedorCtrl {
    async criar(req, res, next){
        try{
            const nome = req.body.nome;
            const email = req.body.email;
            const telefone = req.body.telefone;

            if(!nome || typeof nome !== "string" || !nome.trim()){
                registrarErro("Validação", "Falha ao inserir vendedor", 'Campo "nome" obrigatório');
                return res.status(400).json({erro: "O nome do vendedor é obrigatório."});
            }

            if(!email || typeof email !== "string" || !email.trim()){
                registrarErro("Validação", "Falha ao inserir vendedor", 'Campo "email" obrigatório');
                return res.status(400).json({erro: "O e-mail do vendedor é obrigatório."});
            }

            const vendedor = await vendedorModel.criar({
                nome: nome.trim(),
                email: email.trim(),
                telefone: telefone || ""
            });

            return res.status(201).json(vendedor);

        }catch(erro){
            registrarErro(erro.name, "Falha ao inserir vendedor", erro.message);
            next(erro);
        }
    }

    async listar(req, res, next){
        try{
            const vendedores = await vendedorModel.listar();
            return res.status(200).json(vendedores);
        }catch(erro){
            registrarErro(erro.name, "Falha ao listar vendedores", erro.message);
            next(erro);
        }
    }

    async buscarPorId(req, res, next) {
        try{
            const vendedor = await vendedorModel.buscarPorId(
                req.params.id
            );

            if(!vendedor){
                registrarErro("Consulta", "Falha ao buscar vendedor por ID", 'Vendedor não encontrado');
                return res.status(404).json({erro: "Vendedor não encontrado."});
            }

            return res.status(200).json(vendedor);
        }catch(erro){
            registrarErro(erro.name, "Falha ao buscar vendedor por ID", erro.message);
            next(erro);
        }
    }

    async atualizar(req, res, next){
        try{
            const nome = req.body.nome;
            const email = req.body.email;
            const telefone = req.body.telefone;

            if(!nome || typeof nome !== "string" || !nome.trim()){
                registrarErro("Validação", "Falha ao atualizar vendedor", 'Campo "nome" obrigatório');
                return res.status(400).json({erro: "O nome do vendedor é obrigatório."});
            }

            if(!email || typeof email !== "string" || !email.trim()){
                registrarErro("Validação", "Falha ao atualizar vendedor", 'Campo "email" obrigatório');
                return res.status(400).json({erro: "O e-mail do vendedor é obrigatório."});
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
                registrarErro("Consulta", "Falha ao atualizar vendedor", "Vendedor não encontrado");
                return res.status(404).json({erro: "Vendedor não encontrado."});
            }

            return res.status(200).json(vendedor);
        }catch(erro){
            registrarErro(erro.name, "Falha ao atualizar vendedor", erro.message);
            next(erro);
        }
    }

    async excluir(req, res, next){
        try{
            const excluido = await vendedorModel.excluir(req.params.id);

            if(!excluido){
                registrarErro("Consulta", "Falha ao excluir vendedor", "Vendedor não encontrado");
                return res.status(404).json({erro: "Vendedor não encontrado."});
            }

            return res.status(200).json({
                mensagem: "Vendedor excluído com sucesso."
            });
        }catch(erro){
            registrarErro(erro.name, "Falha ao excluir vendedor", erro.message);
            next(erro);
        }
    }
}

module.exports = new VendedorCtrl();