alert("BOAS VINDAS");
alert("Adivinhe qual o número secreto entre 1 e 10")
let nomeJogador = prompt("Digite seu nome");

let querJogar = confirm("Deseja jogar?")

if (querJogar) {
    alert("Boa sorte, " + nomeJogador);

    const numeroSecreto = 7;
    let acertou = false;
    while (acertou === false) {
        let numeroDigitado = prompt("Digite um numero");
        numeroDigitado = Number(numeroDigitado);
        if (numeroDigitado < 1 || numeroDigitado > 10 || isNaN(numeroDigitado)) {
            alert("Escolha um número entre 1 e 10")
        } else if (numeroDigitado === numeroSecreto) {
            alert("Parabens, você acertou!");
            acertou = true;
        } else if (numeroDigitado > numeroSecreto) {
            alert("É menor!");
        } else if (numeroDigitado < numeroSecreto) {
            alert("É maior!");
        }
    }
}

else {
    alert("Que pena, até a próxima!");
}