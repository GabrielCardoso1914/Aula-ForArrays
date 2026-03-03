const btn = document.getElementById("btn");

btn.addEventListener("click", gerarQuadrados);

function gerarQuadrados() {

    const numero = document.getElementById("numero").value;
    const area = document.getElementById("area");

    area.innerHTML = ""; // limpa antes de gerar novos

    for (let i = 0; i < numero; i++) {

        let quadrado = document.createElement("div");
        quadrado.className = "quadrado";

        area.appendChild(quadrado);
    }
}