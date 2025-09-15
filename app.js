alert('Boas vindas ao jogo do número secreto!');
//variáveis iniciais
let numeroSecreto = parseInt(Math.random() *100 +1);
let tentativas = 1;
console.log(numeroSecreto);
let chute;
//estrutura de repetição
do {
    chute = prompt('Digite um número entre 1 e 100');
    if (chute == numeroSecreto){
    break;   
}else if(chute > numeroSecreto){
    alert('Você errou! o número secreto é menor.');
}else{
    alert('Você errou! o número secreto é maior.');
}
tentativas++;
}
while(chute != numeroSecreto);
//variável criada para deixar no plural ou singular a palavra 'tentativa'
let palavraTentativas = tentativas >1? 'tentativas' : 'tentativa';
alert(`Parabéns, você acertou o número secreto (${numeroSecreto}) com ${tentativas} ${palavraTentativas}`); 
