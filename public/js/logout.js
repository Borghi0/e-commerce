const btnLogout = document.getElementById("btnLogout");

btnLogout.addEventListener("click", async () => {
    try {
        const resposta = await fetch("/usuarios/logout", {method: "POST"});

        const dados = await resposta.json();

        if(!resposta.ok){
            alert(dados.erro || "Erro ao encerrar sessão.");
            return;
        }

        window.location.href = "/";
    } catch(erro) {
        alert("Erro ao encerrar sessão.");
        console.error(erro);
    }
});