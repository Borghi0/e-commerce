const $ = id => document.getElementById(id);
const mensagem = texto => {$("mensagem").textContent = texto;};

async function api(url, metodo = "GET", dados) {
    const opcoes = {method: metodo};

    if(dados !== undefined){
        opcoes.headers = {"Content-Type": "application/json"};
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

    if(!resposta.ok) throw new Error(resultado?.erro || "Erro HTTP " + resposta.status);

    return resultado;
}

function limpar(){
    $("form").reset();
    $("id").value = "";
}

$("form").addEventListener("submit", async evento => {
    evento.preventDefault();

    const id = $("id").value;

    const dados = {
        nome: $("nome").value,
        email: $("email").value,
        telefone: $("telefone").value
    };

    try {
        await api(
            id ? "/vendedores/" + encodeURIComponent(id) : "/vendedores",
            id ? "PUT" : "POST",
            dados
        );

        mensagem(id ? "Vendedor atualizado!" : "Vendedor cadastrado!");

        limpar();
        await listar();
    } catch(erro) {
        mensagem(erro.message);
    }
});

async function listar() {
    try {
        const vendedores = await api("/vendedores");

        $("tabela").replaceChildren();

        vendedores.forEach(v => {
            const tr = document.createElement("tr");

            [v.nome, v.email, v.telefone, v._id].forEach(valor => {
                const td = document.createElement("td");
                td.textContent = valor || "";
                tr.appendChild(td);
            });

            const acoes = document.createElement("td");

            const editar = document.createElement("button");
            editar.type = "button";
            editar.textContent = "Editar";

            editar.addEventListener("click", () => {
                $("id").value = v._id;
                $("nome").value = v.nome;
                $("email").value = v.email;
                $("telefone").value = v.telefone || "";

                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });

                $("nome").focus();
                mensagem("Editando vendedor: " + v.nome);
            });

            const excluir = document.createElement("button");
            excluir.type = "button";
            excluir.textContent = "Excluir";

            excluir.addEventListener("click", async () => {
                if(!confirm("Deseja excluir este vendedor?")){
                    return;
                }

                try {
                    await api(
                        "/vendedores/" + encodeURIComponent(v._id),
                        "DELETE"
                    );

                    mensagem("Vendedor excluído!");
                    await listar();
                } catch(erro) {
                    mensagem(erro.message);
                }
            });

            acoes.append(editar, excluir);
            tr.appendChild(acoes);

            $("tabela").appendChild(tr);
        });

    } catch(erro) {
        mensagem(erro.message);
    }
}

$("btnLimpar").addEventListener("click", () => {
    limpar();
    mensagem("");
});

$("btnAtualizar").addEventListener("click", listar);

listar();