const {getDb} = require("../database");

class Usuario {
    async criar(dados) {
        const db = getDb();

        const resultado = await db.collection("usuarios").insertOne(dados);

        return {
            _id: resultado.insertedId,
            ...dados
        };
    }

    async buscarPorEmail(email) {
        const db = getDb();

        return await db.collection("usuarios").findOne({
            email: email.trim().toLowerCase()
        });
    }
}

module.exports = new Usuario();