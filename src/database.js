const MongoClient = require("mongodb").MongoClient;

const uri = "mongodb://127.0.0.1:27017";
const client = new MongoClient(uri);

let db;

async function conectar(){
    try{
        await client.connect();

        db = client.db("e-commerce");

        console.log("Conectado ao MongoDB!");

        return db;
    } catch(erro){
        console.error("Erro ao conectar ao MongoDB:", erro);
        throw erro;
    }
}

function getDb() {
    if(!db) throw new Error("Banco de dados não conectado.");

    return db;
}

module.exports = {conectar, getDb};
