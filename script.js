// validação do formulário

const modoEscuro = document.querySelector("body")
const botao= document.querySelector(".fundo-escuro")

function mudarCorDeFundo() {

  if (modoEscuro.style.backgroundColor === "black") {
    modoEscuro.style.backgroundColor = "white";

     botao.innerHTML = "modo escuro"


  } else {
    modoEscuro.style.backgroundColor = "black";

    botao.innerHTML = "modo claro"


  }
}

document.addEventListener("DOMContentLoaded", function () {

  const form = document.getElementById("formContato");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const nome = document.getElementById("nome").value;
      const email = document.getElementById("email").value;
      const mensagem = document.getElementById("mensagem").value;
      

      if (nome === "" || email === "" || mensagem === "") {
        alert("Preencha todos os campos!");
        return;
      }

      // validação simples de email
      if (!email.includes("@")) {
        alert("Email inválido!");
        return;
      }

      // sucesso
      alert("Mensagem enviada com sucesso!");

      form.reset();
    });
  }
});