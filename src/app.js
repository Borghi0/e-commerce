const http = require("http");
const fs = require("fs");
const path = require("path");

const database = require("./database");
const categoriaCtrl = require("./controller/categoriaCtrl");
const produtoCtrl = require("./controller/produtoCtrl");
const vendedorCtrl = require("./controller/vendedorCtrl");
const registrarErro = require("./logger");

const PORTA = 8080;

function enviarJson(res, status, dados) {
    if(res.writableEnded || res.destroyed) return;

    res.statusCode = status;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify(dados));
}

function criarResposta(res) {
    return {
        status(codigo){
            res.statusCode = codigo;
            return this;
        },

        json(dados){
            if(res.writableEnded || res.destroyed) return;

            res.setHeader("Content-Type", "application/json; charset=utf-8");
            res.end(JSON.stringify(dados));
        }
    };
}

function lerCorpo(req) {
    return new Promise((resolve, reject) => {
        let corpo = "";

        req.on("data", parte => {
            corpo += parte;

            if(corpo.length > 1_000_000){
                reject(new Error("Corpo da requisição muito grande."));
                req.destroy();
            }
        });

        req.on("end", () => {
            if(!corpo){
                resolve({});
                return;
            }

            try {
                resolve(JSON.parse(corpo));
            } catch {
                reject(new Error("JSON inválido."));
            }
        });

        req.on("error", reject);
    });
}

async function tratarRequisicao(req, res) {
    try {
        const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);

        const caminho = url.pathname;

        if(req.method === "GET" && /\.(css|js)$/i.test(caminho)){
            let caminhoDecodificado;

            try {
                caminhoDecodificado = decodeURIComponent(caminho);
            } catch {
                enviarJson(res, 400, {erro: "Caminho inválido."});
                return;
            }

            const pastaPublica = path.resolve(__dirname, "../public");

            const arquivo = path.resolve(pastaPublica, "." + caminhoDecodificado);

            if(!arquivo.startsWith(pastaPublica + path.sep)){
                enviarJson(res, 403, {erro: "Acesso negado."});
                return;
            }

            const tipos = {
                ".css": "text/css; charset=utf-8",
                ".js": "text/javascript; charset=utf-8"
            };

            fs.readFile(arquivo, (erro, conteudo) => {
                if(erro){
                    enviarJson(res, 404, {erro: "Arquivo estático não encontrado."});
                    return;
                }

                res.statusCode = 200;
                res.setHeader(
                    "Content-Type",
                    tipos[path.extname(arquivo).toLowerCase()]
                );
                res.end(conteudo);
            });

            return;
        }

        const paginas = {
            "/": "vendedores.html",
            "/categorias.html": "categorias.html",
            "/produtos.html": "produtos.html",
            "/vendedores.html": "vendedores.html"
        };

        if(req.method === "GET" && paginas[caminho]){
            const arquivo = path.join(__dirname, "../public", paginas[caminho]);

            fs.readFile(arquivo, (erro, conteudo) => {
                if(erro){
                    registrarErro(erro.name, "Falha ao carregar página HTML", erro.message);
                    enviarJson(res, 500, {erro: "Não foi possível carregar a página."});
                    return;
                }

                res.statusCode = 200;
                res.setHeader("Content-Type", "text/html; charset=utf-8");
                res.end(conteudo);
            });
            return;
        }

        const correspondencia = caminho.match(
            /^\/(vendedores|categorias|produtos)(?:\/([^/]+))?\/?$/
        );

        if(!correspondencia){
            enviarJson(res, 404, {erro: "Recurso não encontrado."});
            return;
        }

        const recurso = correspondencia[1];
        const id = correspondencia[2];

        const controladores = {
            vendedores: vendedorCtrl,
            categorias: categoriaCtrl,
            produtos: produtoCtrl
        };

        const controlador = controladores[recurso];

        const reqCtrl = {
            body: {},
            params: { id }
        };

        const resCtrl = criarResposta(res);

        function next(erro) {
            registrarErro(erro.name, "Falha no processamento da requisição", erro.message);
            enviarJson(res, 500, {erro: "Erro interno do servidor."});
        }

        if(req.method === "POST" && !id){
            reqCtrl.body = await lerCorpo(req);
            await controlador.criar(reqCtrl, resCtrl, next);
            return;
        }

        if(req.method === "GET" && !id){
            await controlador.listar(reqCtrl, resCtrl, next);
            return;
        }
        if(req.method === "GET" && id){
            await controlador.buscarPorId(reqCtrl, resCtrl, next);
            return;
        }

        if(req.method === "PUT" && id){
            reqCtrl.body = await lerCorpo(req);
            await controlador.atualizar(reqCtrl, resCtrl, next);
            return;
        }

        if(req.method === "DELETE" && id){
            await controlador.excluir(reqCtrl, resCtrl, next);
            return;
        }

        enviarJson(res, 405, {erro: "Método não permitido."});

    } catch(erro) {
        registrarErro(erro.name, "Falha no processamento da requisição", erro.message);

        enviarJson(
            res,
            erro.message === "JSON inválido." ? 400 : 500,
            {
                erro: erro.message === "JSON inválido." 
                ? "O JSON enviado é inválido." 
                : "Erro interno do servidor."
            }
        );
    }
}

const servidor = http.createServer((req, res) => {
    tratarRequisicao(req, res)
    .catch(erro => {
        registrarErro(erro.name, "Falha inesperada no servidor", erro.message);
        enviarJson(res, 500, {erro: "Erro interno do servidor."});
    });
});

async function iniciar() {
    try {
        await database.conectar();

        servidor.listen(PORTA, () => {
            console.log(
                `Servidor iniciado em http://localhost:${PORTA}`
            );
        });
    } catch(erro) {
        registrarErro(erro.name, "Falha ao iniciar o servidor", erro.message);
        console.error("Não foi possível iniciar o servidor:", erro.message);
        process.exitCode = 1;
    }
}

iniciar();