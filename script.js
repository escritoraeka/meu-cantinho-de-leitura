const frases = [
    "Tu consegues, apenas tens de focar no plano.",
    "Deus nos amou primeiro que nós.",
    "Cada página pode mudar uma vida.",
    "A leitura transforma destinos.",
    "A fé fortalece o impossível.",
    "Sonhar também é um ato de coragem.",
    "O conhecimento liberta.",
    "Não desista, continue lendo.",
    "Deus escreve histórias lindas.",
    "Seu futuro começa hoje.",
    "A mente que lê, cresce.",
    "A palavra certa muda tudo.",
    "Onde há fé, há vitória.",
    "Leia, aprenda e avance.",
    "A sabedoria é poder.",
    "Seu propósito é maior.",
    "A leitura aproxima de Deus.",
    "Histórias também curam.",
    "Nunca é tarde para aprender.",
    "Uma página pode mudar seu dia.",
];

let index = 0;
const fraseElemento = document.getElementById("frase");

function trocarFrase() {
    fraseElemento.textContent = frases[index];
    index = (index + 1) % frases.length;
}

trocarFrase();
setInterval(trocarFrase, 3000);

function irBiblioteca() {
    window.location.href = "livro.html";
}