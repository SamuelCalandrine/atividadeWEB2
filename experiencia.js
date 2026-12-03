const alvos = document.querySelectorAll(".revelar");

const observador = new IntersectionObserver(
  function (entradas) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visivel");
        observador.unobserve(entrada.target);
      }
    });
  },
  { threshold: 0.15 }
);

alvos.forEach(function (el) {
  observador.observe(el);
});

const contadores = document.querySelectorAll(".contador");

function animarContador(el) {
  const alvo = Number(el.dataset.alvo);
  const duracao = 1400;
  const inicio = performance.now();

  function passo(agora) {
    const progresso = Math.min((agora - inicio) / duracao, 1);
    const valor = Math.floor(progresso * alvo);
    el.textContent = valor.toLocaleString("pt-BR");
    if (progresso < 1) {
      requestAnimationFrame(passo);
    } else {
      el.textContent = alvo.toLocaleString("pt-BR");
    }
  }

  requestAnimationFrame(passo);
}

const obsContador = new IntersectionObserver(
  function (entradas) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) {
        animarContador(entrada.target);
        obsContador.unobserve(entrada.target);
      }
    });
  },
  { threshold: 0.5 }
);

contadores.forEach(function (el) {
  obsContador.observe(el);
});

const menu = document.querySelector(".menu");

window.addEventListener("scroll", function () {
  menu.classList.toggle("encolhido", window.scrollY > 60);
});
