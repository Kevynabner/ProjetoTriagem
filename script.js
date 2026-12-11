
document.addEventListener("DOMContentLoaded", function () {

    const formulario = document.getElementById("formTriagem");
    const mensagem = document.getElementById("mensagem");
    const finalizar = document.getElementById("finalizar");
    const final = document.getElementById("final");
    const prioridade = document.getElementById("prioridade");
    const logar = document.getElementById("login");
    const usuario = document.getElementById("usuario");
    const senha = getElementById("senha");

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

formLogin.addEventListener("submit", function(event) {

    event.preventDefault();

    const user = document.getElementById("usuario").value;
    const password = document.getElementById("senha").value;

    if (user === "admin" && password === "admin" || (user === "Admin" && password === "Admin")) {

        window.location.href = "inicial.html";

    } else {

        alert("E-mail ou Senha inválida!");

    }

});