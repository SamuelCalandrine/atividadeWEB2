function somar(a, b) {
  return a + b;
}

document.getElementById("btnSomar").addEventListener("click", function () {

  const n1 = parseInt(window.prompt("Digite o primeiro número:"), 10);
  const n2 = parseInt(window.prompt("Digite o segundo número:"), 10);

  if (isNaN(n1) || isNaN(n2)) {
    window.alert("Valor inválido. Digite apenas números inteiros.");
    return;
  }

  window.alert("A soma de " + n1 + " + " + n2 + " é " + somar(n1, n2));
});
