document.getElementById("login-form").addEventListener("submit", function (event) {
    event.preventDefault();

    let usuario = document.getElementById("usuario").value;
    let senha = document.getElementById("senha").value;

    // Usuário do RH
    if (usuario === "rh@smartponto.com.br" && senha === "1234") {
        window.location.href = "../dashboards/rh_dashboard.html";
    
    // Usuário Gestor
    } else if (usuario === "gestor@smartponto.com.br" && senha === "1234") {
        window.location.href = "../dashboards/gestor_dashboard.html";

    // Usuário Funcionário
    } else if (usuario === "funcionario@smartponto.com.br" && senha === "1234") {
        window.location.href = "../dashboards/funcionario_dashboard.html";

    // Credenciais inválidas
    } else {
        alert("Usuário ou senha incorretos");
    }
});