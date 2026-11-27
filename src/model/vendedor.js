const ObjectId = require("mongodb").ObjectId;
const getDb = require("../database").getDb;

function criarErro(status, mensagem) {
    const erro = new Error(mensagem);

    erro.status = status;
    erro.mensagem = mensagem;

    return erro;
}

class Vendedor {

    async criar(dados){
        const db = getDb();

        const resultado = await db.collection("vendedores").insertOne(dados);

        return{
            _id: resultado.insertedId,
            ...dados
        };
    }

    async listar(){
        const db = getDb();

        return await db.collection("vendedores").find({}).toArray();
    }

    async buscarPorId(id) {
        const db = getDb();

        if(!ObjectId.isValid(id)){
            throw criarErro(400, "ID do vendedor inválido.");
        }

        return await db.collection("vendedores").findOne({ _id: new ObjectId(id) });
    }

    async atualizar(id, dados){
        const db = getDb();

        if(!ObjectId.isValid(id)){
            throw criarErro(400, "ID do vendedor inválido.");
        }

        const resultado = await db.collection("vendedores").updateOne(
            { _id: new ObjectId(id) },
            { $set: dados }
        );

        if(resultado.matchedCount === 0) return null;

        return await this.buscarPorId(id);
    }

    async excluir(id){
        const db = getDb();

        if(!ObjectId.isValid(id)){
            throw criarErro(400, "ID do vendedor inválido.");
        }

        const resultado = await db.collection("vendedores").deleteOne({ _id: new ObjectId(id) });

        return resultado.deletedCount > 0;
    }
}

module.exports = new Vendedor();