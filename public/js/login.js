const formLogin = document.getElementById("formLogin");
const formCadastro = document.getElementById("formCadastro");

formLogin.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const email = document.getElementById("emailLogin").value;
    const senha = document.getElementById("senhaLogin").value;

    const mensagem = document.getElementById("mensagemLogin");

    try {
        const resposta = await fetch("/usuarios/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({email, senha})
        });

        const dados = await resposta.json();

        if(!resposta.ok) {
            mensagem.textContent = dados.erro;
            return;
        }

        window.location.href = "/categorias.html";
    } catch(erro) {
        mensagem.textContent = "Erro ao realizar login.";
        console.error(erro);
    }
});

formCadastro.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const nome = document.getElementById("nomeCadastro").value;
    const email = document.getElementById("emailCadastro").value;
    const senha = document.getElementById("senhaCadastro").value;

    const mensagem = document.getElementById("mensagemCadastro");

    try {
        const resposta = await fetch("/usuarios", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({nome, email, senha})
        });

        const dados = await resposta.json();

        mensagem.textContent = dados.mensagem || dados.erro;

        if(resposta.ok) {
            formCadastro.reset();
        }
    } catch(erro) {
        mensagem.textContent = "Erro ao cadastrar usuário.";
        console.error(erro);
    }
});