
document.addEventListener("DOMContentLoaded", function () {

    const formulario = document.getElementById("formTriagem");
    const mensagem = document.getElementById("mensagem");
    const finalizar = document.getElementById("finalizar");
    const sair = document.getElementById("sair");
    const final = document.getElementById("final");
    const prioridade = document.getElementById("prioridade");
    const logar = document.getElementById("login");
    const usuario = document.getElementById("usuario");
    const senha = document.getElementById("senha");
    

    formulario.addEventListener("submit", function (event) {

        event.preventDefault();

        // Verifica se os campos obrigatórios foram preenchidos
        if (!formulario.checkValidity()) {

            formulario.classList.add("was-validated");

            mensagem.className = "alert alert-warning";
            mensagem.textContent = "Por favor, preencha os campos obrigatórios.";

            final.textContent = "";

            return;
        }

        // Exibe mensagem de sucesso
        formulario.classList.remove("was-validated");

        mensagem.className = "alert alert-success";
        mensagem.textContent = "Triagem validada com sucesso!.";

        const risco = prioridade.value


        if (risco === "emergencia") {
            mensagem.style.backgroundColor = "#FF0000";
            mensagem.style.color = "black"
            mensagem.textContent = " Triagem validada com sucesso!. Pulseira Vermelha"
        }else if (risco === "muitourgente"){
            mensagem.style.backgroundColor = "#FFA500";
            mensagem.style.color = "black";
            mensagem.textContent = "Triagem validada com sucesso!.  Pulseira Laranja";
        }else if (risco ==="urgente"){
            mensagem.style.backgroundColor = "#FFFF00";
            mensagem.style.color = "black";
            mensagem.textContent = "Triagem validada com sucesso!.  Pulseira Amarela";
        }else if (risco ==="poucourgente"){
            mensagem.style.backgroundColor = "#008000";
            mensagem.style.color = "black";
            mensagem.textContent = "Triagem validada com sucesso!.  Pulseira Verde";
        }else if (risco ==="naourgente"){
            mensagem.style.backgroundColor = "#0000FF";
            mensagem.style.color = "black";
            mensagem.textContent = "Triagem validada com sucesso!.  Pulseira Azul";
        }    

        finalizar.textContent = "Triagem finalizada";
        finalizar.classList.remove("btn-primary");
        finalizar.classList.add("btn-success");

        mensagem.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });

    // Limpa as mensagens ao clicar em Limpar
    formulario.addEventListener("reset", function () {

        formulario.classList.remove("was-validated");

        mensagem.className = "alert d-none";
        mensagem.textContent = "";

        final.textContent = "";

        finalizar.textContent = "Finalizar triagem";
        finalizar.classList.remove("btn-success");
        finalizar.classList.add("btn-primary");

    });


});

const formLogin = document.getElementById("formLogin");

document.addEventListener("DOMContentLoaded", function () {

    const formLogin = document.getElementById("formLogin");

    if (formLogin) {

        formLogin.addEventListener("submit", function (event) {

            event.preventDefault();

            const nome = document.getElementById("nomeUsuario").value;
            const user = document.getElementById("usuario").value;
            const password = document.getElementById("senha").value;

            if (user === "admin" && password === "admin") {

                sessionStorage.setItem("nomeUsuario", nome);

                window.location.href = "inicial.html";

            } else {

                alert("Usuário ou senha inválidos!");

            }

        });

    }

    const nomeLogado = document.getElementById("nomeLogado");

    if (nomeLogado) {

        const nome = sessionStorage.getItem("nomeUsuario");

        if (nome) {
            nomeLogado.textContent = `   Seja bem vindo(a), ${nome}`;
        }

    }

});

document.addEventListener("DOMContentLoaded", function() {

    const botaoSair = document.getElementById("sair");

    botaoSair.addEventListener("click", function(event) {

        event.preventDefault();




        // Limpa os dados da sessão
        sessionStorage.clear();

        // Retorna para a tela de login
        window.location.href = "index.html";

    });

});