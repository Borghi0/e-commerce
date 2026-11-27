const $ = id => document.getElementById(id);
const mensagem = texto => $("mensagem").textContent = texto;

async function api(url, metodo = "GET", dados) {
    const opcoes = {method: metodo};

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

    if(!resposta.ok) throw new Error(resultado?.erro || "Erro HTTP " + resposta.status);

    return resultado;
}

function limpar() {
    $("form").reset();
    $("id").value = "";
}

$("form").addEventListener("submit", async evento => {
    evento.preventDefault();

    const id = $("id").value;
    const dados = {
        nome: $("nome").value,
        descricao: $("descricao").value
    };

    try {
        await api(
            id ? "/categorias/" + encodeURIComponent(id) : "/categorias",
            "POST",
            dados
        );

        mensagem(id ? "Categoria atualizada!" : "Categoria cadastrada!");
        limpar();
        await listar();
    } catch(erro) {
        mensagem(erro.message);
    }
});

async function listar() {
    try {
        const categorias = await api("/categorias");
        $("tabela").replaceChildren();

        categorias.forEach(c => {
            const tr = document.createElement("tr");

            [c.nome, c.descricao, c._id].forEach(valor => {
                const td = document.createElement("td");
                td.textContent = valor || "";
                tr.appendChild(td);
            });

            const acoes = document.createElement("td");

            const editar = document.createElement("button");
            editar.textContent = "Editar";
            editar.onclick = () => {
                $("id").value = c._id;
                $("nome").value = c.nome;
                $("descricao").value = c.descricao;
                window.scrollTo(0, 0);
            };

            const excluir = document.createElement("button");
            excluir.textContent = "Excluir";
            excluir.onclick = async () => {
                if(!confirm("Deseja excluir esta categoria?")) return;
                try {
                    await api("/categorias/" + encodeURIComponent(c._id) + "/excluir", "POST");
                    
                    mensagem("Categoria excluída!");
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
        mensagem(erro.message);
    }
}

listar();