const express = require("express");
const session = require("express-session");
const path = require("path");

const database = require("./database");

const usuarioRoutes = require("./routes/usuarioRoutes");
const categoriaRoutes = require("./routes/categoriaRoutes");
const produtoRoutes = require("./routes/produtoRoutes");
const vendedorRoutes = require("./routes/vendedorRoutes");

const autenticar = require("./middleware/autenticar");
const tratarErro = require("./middleware/tratarErro");

const app = express();

const PORTA = 8080;

app.use(express.json());
app.use(express.urlencoded({extended: true}));

app.use(session({
    secret: "e-commerce-chave-sessao",
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        maxAge: 1000 * 60 * 60
    }
}));

app.use("/css", express.static(path.join(__dirname, "../public/css")));
app.use("/js", express.static(path.join(__dirname, "../public/js")));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../public/login.html"));
});

app.use("/usuarios", usuarioRoutes);

app.get("/categorias.html", autenticar, (req, res) => {
    res.sendFile(path.join(__dirname, "../public/categorias.html"));
});

app.get("/produtos.html", autenticar, (req, res) => {
    res.sendFile(path.join(__dirname, "../public/produtos.html"));
});

app.get("/vendedores.html", autenticar, (req, res) => {
    res.sendFile(path.join(__dirname, "../public/vendedores.html"));
});

app.use("/categorias", autenticar, categoriaRoutes);
app.use("/produtos", autenticar, produtoRoutes);
app.use("/vendedores", autenticar, vendedorRoutes);

app.use((req, res, next) => {
    const erro = new Error("Recurso não encontrado.");

    erro.status = 404;
    erro.mensagem = erro.message;

    next(erro);
});

app.use(tratarErro);

async function iniciarServidor() {
    try {
        await database.conectar();

        app.listen(PORTA, () => {
            console.log(`Servidor rodando em http://localhost:${PORTA}`);
        });
    } catch(erro) {
        console.error("Erro ao iniciar o servidor:", erro);
        process.exit(1);
    }
}

iniciarServidor();