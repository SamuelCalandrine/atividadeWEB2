const albuns = [
  {
    titulo: "Agradeça a Ele",
    artista: "Douglas Paiva",
    capa: "albuns/capa1.png",
    musica: "musicas/musica.mp3"
  }
];

const pilha = document.getElementById("pilha");
const audio = document.getElementById("audio");
const player = document.getElementById("player");
const playerCapa = document.getElementById("playerCapa");
const playerTitulo = document.getElementById("playerTitulo");
const playerArtista = document.getElementById("playerArtista");
const playerPlay = document.getElementById("playerPlay");


const barraProgresso = document.getElementById("progresso");
const tempoAtual = document.getElementById("tempoAtual");
const tempoTotal = document.getElementById("tempoTotal");

let albumAtual = null;

function criarCartao(album) {
  const cartao = document.createElement("article");
  cartao.className = "album";

  const vinil = document.createElement("div");
  vinil.className = "vinil";

  const capaBox = document.createElement("div");
  capaBox.className = "album-capa-box";

  const capa = document.createElement("img");
  capa.className = "album-capa";
  capa.src = album.capa;
  capa.alt = "Capa do álbum " + album.titulo;
  capa.addEventListener("error", function () {
    capaBox.classList.add("sem-capa");
    capaBox.textContent = album.titulo.charAt(0);
  });

  capaBox.appendChild(capa);

  const titulo = document.createElement("h3");
  titulo.className = "album-titulo";
  titulo.textContent = album.titulo;

  const artista = document.createElement("p");
  artista.className = "album-artista";
  artista.textContent = album.artista;

  const botao = document.createElement("button");
  botao.className = "album-play";
  botao.type = "button";
  botao.setAttribute("aria-label", "Tocar " + album.titulo);
  botao.textContent = "▶";

  botao.addEventListener("click", function () {
    tocarAlbum(album, cartao);
  });

  cartao.appendChild(vinil);
  cartao.appendChild(capaBox);
  cartao.appendChild(titulo);
  cartao.appendChild(artista);
  cartao.appendChild(botao);

  return cartao;
}

function tocarAlbum(album, cartao) {
  if (albumAtual === album && !audio.paused) {
    audio.pause();
    return;
  }

  if (albumAtual !== album) {
    albumAtual = album;
    audio.src = album.musica;
    playerCapa.src = album.capa;
    playerCapa.alt = "Capa do álbum " + album.titulo;
    playerTitulo.textContent = album.titulo;
    playerArtista.textContent = album.artista;
  }

  audio.play().catch(function () {
    playerArtista.textContent = "Música não encontrada em musicas/";
  });

  document.querySelectorAll(".album").forEach(function (el) {
    el.classList.remove("tocando");
  });
  cartao.classList.add("tocando");
}

function atualizarBotaoPlay() {
  const tocando = !audio.paused;
  playerPlay.textContent = tocando ? "❚❚" : "▶";
  player.classList.toggle("ativo", tocando);

  if (albumAtual) {
    const cartoes = document.querySelectorAll(".album");
    cartoes.forEach(function (el) {
      el.classList.toggle("tocando", tocando);
    });
  }
}

playerPlay.addEventListener("click", function () {
  if (!albumAtual) {
    const primeiro = document.querySelector(".album-play");
    if (primeiro) {
      primeiro.click();
    }
    return;
  }

  if (audio.paused) {
    audio.play().catch(function () {});
  } else {
    audio.pause();
  }
});

audio.addEventListener("play", atualizarBotaoPlay);
audio.addEventListener("pause", atualizarBotaoPlay);
audio.addEventListener("ended", function () {
  atualizarBotaoPlay();
});

audio.volume = 0.01;

function formatarTempo(segundos) {
  if (!isFinite(segundos) || segundos < 0) {
    return "0:00";
  }
  const minutos = Math.floor(segundos / 60);
  const resto = Math.floor(segundos % 60);
  return minutos + ":" + String(resto).padStart(2, "0");
}

audio.addEventListener("loadedmetadata", function () {
  tempoTotal.textContent = formatarTempo(audio.duration);
  barraProgresso.max = audio.duration;
});

audio.addEventListener("timeupdate", function () {
  if (!barraProgresso.dataset.arrastando) {
    barraProgresso.value = audio.currentTime;
  }
  tempoAtual.textContent = formatarTempo(audio.currentTime);
});

barraProgresso.addEventListener("input", function () {
  barraProgresso.dataset.arrastando = "sim";
  tempoAtual.textContent = formatarTempo(Number(barraProgresso.value));
});

barraProgresso.addEventListener("change", function () {
  audio.currentTime = Number(barraProgresso.value);
  delete barraProgresso.dataset.arrastando;
});

audio.addEventListener("ended", function () {
  barraProgresso.value = 0;
  tempoAtual.textContent = "0:00";
});

albuns.forEach(function (album) {
  pilha.appendChild(criarCartao(album));
});
