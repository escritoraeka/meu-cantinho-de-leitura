const livro = localStorage.getItem("liivroSelecionado");

document.getElementById("nomeLivro").innerText =
livro ? livro : "Livro selecionado";

function enviarWhats() {
    const mensagem = encodeURIComponent(`Olá, já fiz o pagamento do livro *${livro}* no valor de 4.500 kz. Segue o comprovativo.`);

    window.open (
      `https://wa.me/927488351?text=${mensagem}` ,
      "_blank"
    );
}

function voltarLivro() {
    window.history.back();
}