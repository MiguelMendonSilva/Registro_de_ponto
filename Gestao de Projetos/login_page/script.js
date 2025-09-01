document.getElementById("login-form").addEventListener("submit", function (event) {
    event.preventDefault();

    let usuario = document.getElementById("usuario").value;
    let senha = document.getElementById("senha").value;

    if (usuario == "admin@teste.com.br" && senha == "1234") {
        window.location.href = "../pagina_inicial/index.html";
    } else {
        alert("Usuário ou senha incorretos");
    }
});