const $ = id => document.getElementById(id);
const mensagem = texto => $("mensagem").textContent = texto;

async function api(url, metodo = "GET", dados) {
    const opcoes = { method: metodo };

    if(dados !== undefined){
        opcoes.headers = { "Content-Type": "application/json" };
        opcoes.body = JSON.stringify(dados);
    }

    const resposta = await fetch(url, opcoes);
    const texto = await resposta.text();
    let resultado;

    try {
        resultado = texto ? JSON.parse(texto) : null;
    } catch {
        throw new Error("Resposta inválida do servidor.");
    }

    if(!resposta.ok){
        throw new Error(resultado?.erro || "Erro HTTP " + resposta.status);
    }

    return resultado;
}

function limpar() {
    $("form").reset();
    $("id").value = "";
}

async function carregarRelacionamentos() {
    try {
        const [categorias, vendedores] = await Promise.all([
            api("/categorias"),
            api("/vendedores")
        ]);

        $("categoriaId").replaceChildren(
            new Option("Selecione uma categoria", "")
        );

        categorias.forEach(c => {
            $("categoriaId").add(new Option(c.nome, String(c._id)));
        });

        $("vendedorId").replaceChildren(
            new Option("Selecione um vendedor", "")
        );

        vendedores.forEach(v => {
            $("vendedorId").add(new Option(v.nome, String(v._id)));
        });
    } catch(erro) {
        mensagem("Erro ao carregar categorias e vendedores: " + erro.message);
    }
}

$("form").addEventListener("submit", async evento => {
    evento.preventDefault();

    const id = $("id").value;
    const dados = {
        nome: $("nome").value,
        descricao: $("descricao").value,
        preco: Number($("preco").value),
        quantidade: Number($("quantidade").value),
        categoriaId: $("categoriaId").value,
        vendedorId: $("vendedorId").value
    };

    try {
        await api(
            id ? "/produtos/" + encodeURIComponent(id) : "/produtos",
            id ? "PUT" : "POST",
            dados
        );

        mensagem(id ? "Produto atualizado!" : "Produto cadastrado!");
        limpar();
        await listar();
    } catch(erro) {
        mensagem(erro.message);
    }
});

async function listar() {
    try {
        const produtos = await api("/produtos");
        $("tabela").replaceChildren();

        produtos.forEach(p => {
            const tr = document.createElement("tr");

            [
                p.nome,
                p.descricao,
                Number(p.preco).toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL"
                }),
                p.quantidade,
                p.categoriaId,
                p.vendedorId,
                p._id
            ].forEach(valor => {
                const td = document.createElement("td");
                td.textContent = valor == null ? "" : String(valor);
                tr.appendChild(td);
            });

            const acoes = document.createElement("td");

            const editar = document.createElement("button");
            editar.textContent = "Editar";
            editar.onclick = async () => {
                await carregarRelacionamentos();

                $("id").value = p._id;
                $("nome").value = p.nome;
                $("descricao").value = p.descricao;
                $("preco").value = p.preco;
                $("quantidade").value = p.quantidade;
                $("categoriaId").value = String(p.categoriaId || "");
                $("vendedorId").value = String(p.vendedorId || "");

                window.scrollTo(0, 0);
            };

            const excluir = document.createElement("button");
            excluir.textContent = "Excluir";
            excluir.onclick = async () => {
                if(!confirm("Deseja excluir este produto?")) return;
                try {
                    await api("/produtos/" + encodeURIComponent(p._id), "DELETE");
                    mensagem("Produto excluído!");
                    await listar();
                } catch(erro) {
                    mensagem(erro.message);
                }
            };

            acoes.append(editar, excluir);
            tr.appendChild(acoes);
            $("tabela").appendChild(tr);
        });
    } catch(erro) {
        mensagem("Erro ao listar produtos: " + erro.message);
    }
}

async function iniciar() {
    await carregarRelacionamentos();
    await listar();
}

iniciar();