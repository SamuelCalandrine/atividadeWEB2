const formulario = document.getElementById("formLogin");
const email = document.getElementById("email");
const senha = document.getElementById("senha");

function validarCampo(campo, nome) {
  const mensagem = document.getElementById("erro-" + campo.id);

  if (campo.value.trim() === "") {
    campo.classList.add("campo-erro");
    mensagem.textContent = "O campo " + nome + " deve ser preenchido.";
    return false;
  }

  campo.classList.remove("campo-erro");
  mensagem.textContent = "";
  return true;
}

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const emailOk = validarCampo(email, "e-mail");
  const senhaOk = validarCampo(senha, "senha");

  if (emailOk && senhaOk) {
    mostrarSucesso();
  } else {
    esconderSucesso();
  }
});

const msgSucesso = document.getElementById("msgSucesso");

function mostrarSucesso() {
  msgSucesso.textContent = "Enviado com sucesso!";

  msgSucesso.classList.remove("visivel");
  void msgSucesso.offsetWidth;
  msgSucesso.classList.add("visivel");
}

function esconderSucesso() {
  msgSucesso.classList.remove("visivel");
  msgSucesso.textContent = "";
}

[email, senha].forEach(function (campo) {
  campo.addEventListener("input", function () {
    campo.classList.remove("campo-erro");
    document.getElementById("erro-" + campo.id).textContent = "";
    esconderSucesso();
  });
});
