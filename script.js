// ============================
// ELEMENTOS
// ============================

const telas = document.querySelectorAll(".tela");

const inicio = document.getElementById("inicio");
const cartas = document.getElementById("cartas");
const surpresa = document.getElementById("surpresa");
const pedido = document.getElementById("pedido");
const finalTela = document.getElementById("final");

const btnComecar = document.getElementById("btnComecar");
const btnSurpresa = document.getElementById("btnSurpresa");

const giftBox = document.getElementById("giftBox");

const btnSim = document.getElementById("sim");
const btnNao = document.getElementById("nao");

const hearts = document.getElementById("hearts");

// ============================
// TROCAR TELA
// ============================

function mostrarTela(tela) {

    telas.forEach(t => t.classList.remove("ativa"));

    tela.classList.add("ativa");

}

// ============================
// BOTÕES
// ============================

btnComecar.onclick = () => {

    mostrarTela(cartas);

}

btnSurpresa.onclick = () => {

    mostrarTela(surpresa);

}

giftBox.onclick = () => {

    explodirCoracoes();

    setTimeout(() => {

        mostrarTela(pedido);

    }, 1200);

}

btnSim.onclick = () => {

    mostrarTela(finalTela);

}

// ============================
// BOTÃO NÃO FUGINDO
// ============================

function fugir() {

    const largura = window.innerWidth - btnNao.offsetWidth - 40;

    const altura = window.innerHeight - btnNao.offsetHeight - 40;

    const x = Math.random() * largura;

    const y = Math.random() * altura;

    btnNao.style.position = "fixed";

    btnNao.style.left = x + "px";

    btnNao.style.top = y + "px";

    btnNao.style.transform =
        `rotate(${Math.random()*360}deg)
         scale(${0.8 + Math.random()*0.5})`;

}

btnNao.addEventListener("mouseenter", fugir);

btnNao.addEventListener("click", fugir);

// ============================
// CORAÇÕES SUBINDO
// ============================

function criarCoracao() {

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "💜";

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize =
        (18 + Math.random() * 25) + "px";

    heart.style.animationDuration =
        (5 + Math.random() * 6) + "s";

    hearts.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 10000);

}

setInterval(criarCoracao, 350);

// ============================
// EXPLOSÃO DE CORAÇÕES
// ============================

function explodirCoracoes() {

    for(let i=0;i<80;i++){

        setTimeout(() => {

            criarCoracao();

        }, i*25);

    }

}

// ============================
// CONTADOR
// ============================

// Data que vocês começaram

const inicioNamoro = new Date(
    "2026-06-14T00:00:00"
);

// Elementos

const dias = document.getElementById("dias");
const horas = document.getElementById("horas");
const minutos = document.getElementById("minutos");
const segundos = document.getElementById("segundos");

function atualizarContador(){

    const agora = new Date();

    const diferenca =
        agora - inicioNamoro;

    const totalSegundos =
        Math.floor(diferenca/1000);

    const totalMinutos =
        Math.floor(totalSegundos/60);

    const totalHoras =
        Math.floor(totalMinutos/60);

    const totalDias =
        Math.floor(totalHoras/24);

    dias.textContent = totalDias;

    horas.textContent =
        totalHoras % 24;

    minutos.textContent =
        totalMinutos % 60;

    segundos.textContent =
        totalSegundos % 60;

}

setInterval(atualizarContador,1000);

atualizarContador();

// ============================
// BRILHO AO MOVER O MOUSE
// ============================

document.addEventListener("mousemove", e => {

    const brilho = document.createElement("div");

    brilho.style.position = "fixed";

    brilho.style.left = e.clientX + "px";

    brilho.style.top = e.clientY + "px";

    brilho.style.width = "6px";

    brilho.style.height = "6px";

    brilho.style.borderRadius = "50%";

    brilho.style.background = "#ffffff";

    brilho.style.pointerEvents = "none";

    brilho.style.opacity = ".8";

    brilho.style.transition = "1s";

    brilho.style.zIndex = "999";

    document.body.appendChild(brilho);

    setTimeout(()=>{

        brilho.style.opacity="0";

        brilho.style.transform="scale(4)";

    },20);

    setTimeout(()=>{

        brilho.remove();

    },900);

});
