// validação do formulário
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