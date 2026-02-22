function trocarLivro(titulo, meta, descricao, imagem) {
    const [ano, idade, tema] = meta.split("|");

    document.getElementById("hero").style.opacity = 0;

    setTimeout(() => {

        document.getElementById("titulo").innerText = titulo;

        document.getElementById("descricao").innerText = descricao;

        document.getElementById("imgLivro").src = imagem;

        document.getElementById("meta").innerHTML = `<span><i class="fa-solid fa-calendar"></i> ${ano}</span> 
        <span><i class="fa-solid fa-user-shield"></i> ${idade}</span>
        
        <span><i class="fa-solid fa-heart"></i> ${tema}</span>`;

        document.getElementById("hero").style.opacity = 1;
        }, 300);
    }

    function voltar() {
        window.location.href = "index.html";
    }
    function comprar() {
    window.location.href = "pagamento.html";
}