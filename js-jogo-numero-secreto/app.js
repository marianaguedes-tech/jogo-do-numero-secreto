//Informação do jogo
let listaNumeros = [];
let numeroMaximo = 10;
let numeroSecreto = numeroAleatorio();
let tentativas = 1;

//Formula para multiplicar as funções sem precisar reescreve-las varias vezes
function textoGeral (tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    //Gerador de voz
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2});   
}

//Texto base
function textoBase() {
    textoGeral ('h1', 'Bem vindo ao jogo do número secreto');
    textoGeral ('p', 'Escolha um número de 1 a 10');
}

textoBase();

//Função do botão Chutar
function botaoChutar() {
    let chute = document.querySelector('input').value;
    
    if (chute == numeroSecreto){
        textoGeral('h1', 'Parabéns!');
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativas = `Você acertou o numero secreto com ${tentativas} ${palavraTentativa}!`;
        textoGeral('p', mensagemTentativas);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (chute > numeroSecreto){
            textoGeral('p', 'O número secreto é menor');
        } else {
            textoGeral('p', 'O número secreto é maior');
        }
        tentativas++;
        limparCampo();
    }
}

//Estrutura do jogo
function numeroAleatorio(){
    let numeroEscolhido = parseInt(Math.random() * numeroMaximo + 1);
    let limiteLista = listaNumeros.length;
    if (limiteLista == numeroMaximo) {
        listaNumeros - [];
    }

    if (listaNumeros.includes(numeroEscolhido)) {
        return numeroAleatorio();
    } else {
        listaNumeros.push(numeroEscolhido);
        console.log(listaNumeros);
        return numeroEscolhido;
    }
}

function limparCampo() {
    chute = document.querySelector('input');
    chute.value = '';
}

//Função do botão novo jogo
function botaoNovoJogo() {
    numeroSecreto = numeroAleatorio();
    limparCampo();
    tentativas = 1;
    textoWeb();
    document.getElementById('reiniciar').setAttribute('disabled', true);
}