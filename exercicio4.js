const campo = document.getElementById("palavra");
const lista = document.getElementById("lista");

function adicionarPalavra() {
  const palavra = campo.value.trim();
  if (palavra === "") {
    campo.focus();
    return;
  }

  const item = document.createElement("li");

  const texto = document.createElement("span");
  texto.textContent = palavra;

  const botaoX = document.createElement("button");
  botaoX.textContent = "X";
  botaoX.className = "botao-x";
  botaoX.setAttribute("aria-label", "Remover " + palavra);
  botaoX.addEventListener("click", function () {
    item.remove();
  });

  item.append(texto, botaoX);
  lista.appendChild(item);

  campo.value = "";
  campo.focus();
}

document.getElementById("btnAdicionar").addEventListener("click", adicionarPalavra);

campo.addEventListener("keydown", function (evento) {
  if (evento.key === "Enter") {
    adicionarPalavra();
  }
});
