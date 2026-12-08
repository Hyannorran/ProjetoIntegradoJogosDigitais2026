
const gameBoard = document.getElementById("game-board");
const tempo = document.getElementById("timer");
const victoryScreen = document.getElementById("victory-screen");
const tempoFinal = document.getElementById("final-time");
const jogarNovamente = document.getElementById("play-again");

const duracaoDePartida = 5 * 60;

let cartaVirada = [];
let parUnido = 0;
let iniciarJogo = false;
let bloqueioDeAcao = false;
let jogoFinalizado = false;

let tempoRestante = duracaoDePartida;
let intervaloDeAnalise = null;
let desfecho = null;


const personagens = [
    "personagem1",
    "personagem2",
    "personagem3",
    "personagem4",
    "personagem5",
    "personagem6"
];

function criarCartas() {

    gameBoard.innerHTML = "";

    let cartas = personagens.concat(personagens);

    cartas.sort(function () {
        return Math.random() - 0.5;
    }
);

    for (let i = 0; i < cartas.length; i++) {

        let personagem = cartas[i];

        const carta = document.createElement("div");

        carta.classList.add("card");

        carta.dataset.character = personagem;

        carta.innerHTML = `
            <img src="imagens-do-site/Cartas/CartaFundo.png" class="card-back">
            <img src="imagens-do-site/Cartas/${personagem}.jpg" class="card-front">
        `;
        carta.addEventListener("click", virarCarta);

        gameBoard.appendChild(carta);

    }
}

function virarCarta() {

    if (bloqueioDeAcao || jogoFinalizado) return;

    if (cartaVirada.length >= 2) return;

    if (this.classList.contains("flipped")) return;

    if (!iniciarJogo) {

        iniciarJogo = true;

        iniciarContagem();
    }

    this.classList.add("flipped");

    cartaVirada.push(this);

    if (cartaVirada.length == 2) {

        checarEscolhas();

    }
}

function checarEscolhas() {

    const primeiraCarta = cartaVirada[0];
    const segundaCarta = cartaVirada[1];
    const escolhasIguais = primeiraCarta.dataset.character == segundaCarta.dataset.character;

    if (escolhasIguais) {
        parUnido++;
        cartaVirada = [];
        checarResultadoFinal();

    } else {

        bloqueioDeAcao = true;
        desfecho = setTimeout(function () {

            primeiraCarta.classList.remove("flipped");
            segundaCarta.classList.remove("flipped");
            cartaVirada = [];
            bloqueioDeAcao = false;
            desfecho = null;

        }, 1000);

    }

}

function checarResultadoFinal() {

    if (parUnido == personagens.length) {

        jogoFinalizado = true;
        clearInterval(intervaloDeAnalise);
        intervaloDeAnalise = null;
        tempoFinal.textContent = formatarTempo(tempoRestante);
        victoryScreen.style.display = "block";

    }

}

function formatarTempo(segundos) {

    let minutos = Math.floor(segundos / 60);
    let segundosRestantes = segundos % 60;

    if (minutos < 10) {
        minutos = "0" + minutos;
    }

    if (segundosRestantes < 10) {
        segundosRestantes = "0" + segundosRestantes;
    }

    return minutos + ":" + segundosRestantes;

}
function iniciarContagem() {

    if (intervaloDeAnalise != null || jogoFinalizado) return;

    intervaloDeAnalise = setInterval(function () {

        tempoRestante--;

        tempo.textContent = formatarTempo(tempoRestante);

        if (tempoRestante <= 0) {

            clearInterval(intervaloDeAnalise);

            intervaloDeAnalise = null;

            jogoFinalizado = true;
            bloqueioDeAcao = true;

            alert("Tempo esgotado! A partida será reiniciada.");

            reiniciarPagina();

        }

    }, 1000);

}

function reiniciarPagina() {
    clearInterval(intervaloDeAnalise);
    clearTimeout(desfecho);

    intervaloDeAnalise = null;
    desfecho = null;
    tempoRestante = duracaoDePartida;
    cartaVirada = [];
    parUnido = 0;
    iniciarJogo = false;
    jogoFinalizado = false;
    bloqueioDeAcao = false;

    tempo.textContent = formatarTempo(tempoRestante);

    victoryScreen.style.display = "none";

    criarCartas();

}
jogarNovamente.addEventListener("click", reiniciarPagina);
tempo.textContent = formatarTempo(tempoRestante);
criarCartas();
