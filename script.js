const API_URL = "https://script.google.com/macros/s/AKfycbyJS9Up3coQeBkgDReokaHHAWPomA_8m6kJVrrZXzIcxTenNu0efX8JzEB_mW3beLpnuQ/exec";

function navegar(viewId) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.getElementById(viewId).classList.add("active");
}

function logout() {
  localStorage.removeItem("usuarioLogado");
  navegar("view-login");
}

document.addEventListener("DOMContentLoaded", function () {

  const cadastroForm = document.getElementById("cadastroForm");
  const loginForm = document.getElementById("loginForm");

  // ==========================
  // CADASTRO
  // ==========================
  cadastroForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const nome = document.getElementById("cadNome").value.trim();
    const email = document.getElementById("cadEmail").value.trim();
    const senha = document.getElementById("cadSenha").value.trim();

    fetch(API_URL, {
      method: "POST",
      body: new URLSearchParams({
        "nome": nome,
        "email": email,
        "senha": senha
      })
    })
    .then(res => res.text())
    .then(response => {
      console.log("Resposta do servidor:", response);

      if (response === "SUCESSO") {
        alert("Usuário cadastrado com sucesso!");
        cadastroForm.reset();
        navegar("view-login");

      } else if (response === "EMAIL_EXISTE") {
        alert("Este email já está cadastrado!");

      } else {
        alert("Erro inesperado: " + response);
      }
    })
    .catch(error => {
      console.error("Erro:", error);
      alert("Erro ao conectar com o servidor.");
    });
  });

  // ==========================
  // LOGIN
  // ==========================
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();

    if (!email) {
      alert("Digite o email.");
      return;
    }

    localStorage.setItem("usuarioLogado", email);
    document.getElementById("usuarioLogado").innerText = email;
    navegar("view-painel");
  });

});