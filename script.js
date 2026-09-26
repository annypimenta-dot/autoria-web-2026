const cards = document.querySelectorAll(".card");

cards.forEach(function (card) {

    card.addEventListener("click", function () {

        if (card.classList.contains("bloqueado")) {

            alert("🔒 Essa fase ainda está bloqueada!");

        } else if (card.classList.contains("atual")) {

            alert("🧸💕 Essa é sua fase atual! Continue estudando!");

        } else if (card.classList.contains("concluido")) {

            alert("⭐ Parabéns! Você já concluiu essa fase!");

        }

    });

});

const botao = document.querySelector(".fase.atual .botao");

if (botao) {

    botao.addEventListener("click", function () {

        alert("🧸💕 Boa sorte! Continue aprendendo CSS!");

    });

}
