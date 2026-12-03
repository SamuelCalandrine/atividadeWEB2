const elementosRevelar = document.querySelectorAll(".revelar");

const observador = new IntersectionObserver(
  function (entradas) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visivel");
        observador.unobserve(entrada.target);
      }
    });
  },
  { threshold: 0.12 }
);

elementosRevelar.forEach(function (el, indice) {
  el.style.transitionDelay = (indice % 3) * 0.08 + "s";
  observador.observe(el);
});

const hero = document.querySelector(".hero");
const foto = document.querySelector(".hero-foto");

window.addEventListener("scroll", function () {
  const y = window.scrollY;
  if (y < 600 && foto) {
    foto.style.transform = "translateY(" + y * 0.12 + "px) scale(" + (1 + y * 0.0002) + ")";
  }
  if (hero) {
    hero.classList.toggle("rolado", y > 80);
  }
});

const titulo = document.querySelector(".hero h1");

if (titulo) {
  const texto = titulo.innerHTML;
  titulo.innerHTML = "";
  const partes = texto.split(/(<[^>]+>)/);

  let atraso = 0;

  partes.forEach(function (parte) {
    if (parte.startsWith("<")) {
      titulo.innerHTML += parte;
      return;
    }
    for (const letra of parte) {
      const span = document.createElement("span");
      span.className = "letra";
      span.textContent = letra === " " ? "\u00A0" : letra;
      span.style.animationDelay = atraso + "s";
      atraso += 0.05;
      titulo.appendChild(span);
    }
  });
}

const menuLinks = document.querySelectorAll(".menu a");

menuLinks.forEach(function (link) {
  link.addEventListener("click", function (evento) {
    const href = link.getAttribute("href");
    if (href.startsWith("#")) {
      const alvo = document.querySelector(href);
      if (alvo) {
        evento.preventDefault();
        alvo.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  });
});

const barraLeitura = document.getElementById("barraLeitura");

window.addEventListener("scroll", function () {
  const altura = document.documentElement.scrollHeight - window.innerHeight;
  const progresso = altura > 0 ? (window.scrollY / altura) * 100 : 0;
  if (barraLeitura) {
    barraLeitura.style.width = progresso + "%";
  }
});

const contadores = document.querySelectorAll(".contador");

function animarContador(el) {
  const alvo = Number(el.dataset.alvo);
  const sufixo = el.dataset.sufixo || "";
  const duracao = 1500;
  const inicio = performance.now();

  function passo(agora) {
    const progresso = Math.min((agora - inicio) / duracao, 1);
    const suavizado = 1 - Math.pow(1 - progresso, 3);
    el.textContent = Math.floor(suavizado * alvo).toLocaleString("pt-BR") + sufixo;
    if (progresso < 1) {
      requestAnimationFrame(passo);
    } else {
      el.textContent = alvo.toLocaleString("pt-BR") + sufixo;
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
  { threshold: 0.6 }
);

contadores.forEach(function (el) {
  obsContador.observe(el);
});
