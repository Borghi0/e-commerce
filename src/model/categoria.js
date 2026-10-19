const ObjectId = require("mongodb").ObjectId;
const getDb = require("../database").getDb;

class Categoria {

    async criar(dados){
        const db = getDb();

        const resultado = await db.collection("categorias").insertOne(dados);

        return{
            _id: resultado.insertedId,
            ...dados
        };
    }

    async listar(){
        const db = getDb();

        return await db.collection("categorias").find({}).toArray();
    }

    async buscarPorId(id) {
        const db = getDb();

        if(!ObjectId.isValid(id)) return null;

        return await db.collection("categorias").findOne({ _id: new ObjectId(id) });
    }

    async atualizar(id, dados){
        const db = getDb();

        if(!ObjectId.isValid(id)){
            return null;
        }

        const resultado = await db.collection("categorias").updateOne(
            { _id: new ObjectId(id) },
            { $set: dados }
        );

        if(resultado.matchedCount === 0) return null;
        
        return await this.buscarPorId(id);
    }

    async excluir(id){
        const db = getDb();

        if(!ObjectId.isValid(id)) return false;

        const resultado = await db.collection("categorias").deleteOne({ _id: new ObjectId(id) });

        return resultado.deletedCount > 0;
    }
}

module.exports = new Categoria();