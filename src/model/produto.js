const ObjectId = require("mongodb").ObjectId;
const getDb = require("../database").getDb;

function criarErro(status, mensagem) {
    const erro = new Error(mensagem);

    erro.status = status;
    erro.mensagem = mensagem;

    return erro;
}

class Produto {

    async criar(dados){
        const db = getDb();

        const resultado = await db.collection("produtos").insertOne(dados);

        return{
            _id: resultado.insertedId,
            ...dados
        };
    }

    async listar(){
        const db = getDb();

        return await db.collection("produtos").find({}).toArray();
    }

    async buscarPorId(id) {
        const db = getDb();

        if(!ObjectId.isValid(id)){
            throw criarErro(400, "ID do produto inválido.");
        }

        return await db.collection("produtos").findOne({ _id: new ObjectId(id) });
    }

    async atualizar(id, dados){
        const db = getDb();

        if(!ObjectId.isValid(id)){
            throw criarErro(400, "ID do produto inválido.");
        }

        const resultado = await db.collection("produtos").updateOne(
            { _id: new ObjectId(id) },
            { $set: dados }
        );

        if(resultado.matchedCount === 0) return null;

        return await this.buscarPorId(id);
    }

    async excluir(id){
        const db = getDb();

        if(!ObjectId.isValid(id)){
            throw criarErro(400, "ID do produto inválido.");
        }

        const resultado = await db.collection("produtos").deleteOne({ _id: new ObjectId(id) });

        return resultado.deletedCount > 0;
    }
}

module.exports = new Produto();