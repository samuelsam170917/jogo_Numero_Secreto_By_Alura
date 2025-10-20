var listaNumeroSecretoSorteados = [];
let limiteDaLista = 10;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;
exibirMensagemInicial();

function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2})
}
function verificarChute() {
    let chute = document.querySelector('input').value; 
    if (chute == numeroSecreto) {
    exibirTextoNaTela('h1', 'Acertou!');
    let palavraTentativa = tentativas>1 ?'tentativas' : 'tentativa';
    let mensagemTentativas = `Você descobriu o número secreto com ${tentativas} ${palavraTentativa} !`;
    document.getElementById('reiniciar').removeAttribute('disabled');

    exibirTextoNaTela('p', mensagemTentativas);
     } else {
     if (chute > numeroSecreto) {
        exibirTextoNaTela('p', 'O número secreto é menor');
     } else {
         exibirTextoNaTela('p', 'O número secreto é maior');
         
  }
  tentativas++
  limparCampo();
 }   
}
function gerarNumeroAleatorio(){
    let numeroSorteado = parseInt(Math.random()* limiteDaLista + 1);
    let quantidadeDeNumeroSorteados = listaNumeroSecretoSorteados.length;

    if(quantidadeDeNumeroSorteados == limiteDaLista){
       listaNumeroSecretoSorteados = []
    }

    if(listaNumeroSecretoSorteados.includes(numeroSorteado)) {
       return gerarNumeroAleatorio();
    } else {
        listaNumeroSecretoSorteados.push(numeroSorteado);
        console.log(listaNumeroSecretoSorteados);
        return numeroSorteado;
    }
}

function limparCampo(){
    chute = document.querySelector('input');
    chute.value = '';
}
function exibirMensagemInicial() {
   exibirTextoNaTela('h1', 'Hora do desafio');
   exibirTextoNaTela('p', 'Digite um número de 1 a 10');
}
function reiniciarJogo(){
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    exibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true);
}