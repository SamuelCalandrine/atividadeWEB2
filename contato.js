const formulario = document.getElementById("formulario");
const msgSucesso = document.getElementById("msgSucesso");

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  msgSucesso.textContent = "Enviado com sucesso!";
  msgSucesso.classList.remove("visivel");
  void msgSucesso.offsetWidth;
  msgSucesso.classList.add("visivel");

  formulario.reset();
});

formulario.addEventListener("input", function () {
  msgSucesso.classList.remove("visivel");
  msgSucesso.textContent = "";
});
