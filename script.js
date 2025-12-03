document.getElementById("btn-calcular").addEventListener("click", calcularIMC);

function calcularIMC() {
    const peso = parseFloat(document.getElementById("peso").value);
    const altura = parseFloat(document.getElementById("altura").value);

    const resultadoIMC = document.getElementById("resultadoIMC");
    const classificacaoEl = document.getElementById("classificacao");
    const barra = document.getElementById("barra-indicador");

    if (!peso || !altura || altura <= 0) {
        resultadoIMC.textContent = "Preencha todos os campos corretamente!";
        classificacaoEl.textContent = "";
        barra.style.width = "0%";
        return;
    }

    const imc = (peso / (altura * altura)).toFixed(2);
    resultadoIMC.textContent = "IMC: " + imc;

    let classificacao = "";
    let cor = "";
    let porcentagem = 0;

    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
        cor = "#2196F3";
        porcentagem = 10;
    } else if (imc < 24.9) {
        classificacao = "Peso normal";
        cor = "#4CAF50";
        porcentagem = 30;
    } else if (imc < 29.9) {
        classificacao = "Sobrepeso";
        cor = "#FFB300";
        porcentagem = 50;
    } else if (imc < 34.9) {
        classificacao = "Obesidade grau 1";
        cor = "#FF9800";
        porcentagem = 70;
    } else if (imc < 39.9) {
        classificacao = "Obesidade grau 2";
        cor = "#F44336";
        porcentagem = 85;
    } else {
        classificacao = "Obesidade grau 3";
        cor = "#B71C1C";
        porcentagem = 100;
    }

    classificacaoEl.textContent = classificacao;
    classificacaoEl.style.color = cor;

    // Barra dinâmica
    barra.style.width = porcentagem + "%";
    barra.style.backgroundColor = cor;
}
