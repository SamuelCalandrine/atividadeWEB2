const titulo = document.getElementById("titulo");
const campoTitulo = document.getElementById("campoTitulo");

function alterarTitulo() {
  const novoTitulo = campoTitulo.value.trim();

  if (novoTitulo === "") {
    campoTitulo.classList.add("campo-erro");
    campoTitulo.focus();
    return;
  }

  campoTitulo.classList.remove("campo-erro");
  titulo.textContent = novoTitulo;
  campoTitulo.value = "";
  campoTitulo.focus();
}

document.getElementById("btnTitulo").addEventListener("click", alterarTitulo);

campoTitulo.addEventListener("keydown", function (evento) {
  if (evento.key === "Enter") {
    evento.preventDefault();
    alterarTitulo();
  }
});

campoTitulo.addEventListener("input", function () {
  campoTitulo.classList.remove("campo-erro");
});

document.getElementById("btnFundo").addEventListener("click", function () {
  const matiz = Math.floor(Math.random() * 360);
  document.body.style.backgroundColor = "hsl(" + matiz + ", 45%, 18%)";
});
