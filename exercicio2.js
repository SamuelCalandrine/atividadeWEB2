function somarLista(lista) {
  let total = 0;
  for (let i = 0; i < lista.length; i++) {
    total += lista[i];
  }
  return total;
}

document.getElementById("btnSomar").addEventListener("click", function () {
  const numeros = [];

  while (true) {
    const entrada = window.prompt("Digite um número (ou 's' para parar):");

    if (entrada === null || entrada.trim().toLowerCase() === "s") {
      break;
    }

    const n = parseInt(entrada, 10);
    if (isNaN(n)) {
      window.alert("Valor inválido. Digite um número ou 's'.");
      continue;
    }
    numeros.push(n);
  }

  if (numeros.length === 0) {
    window.alert("Nenhum número foi informado.");
    return;
  }

  window.alert("Números: " + numeros.join(", ") + "\nSoma: " + somarLista(numeros));
});
