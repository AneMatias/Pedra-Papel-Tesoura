function jogar(escolhaJogador){

const opcoes = ["pedra","papel","tesoura"];

const escolhaCPU = opcoes[Math.floor(Math.random()*3)];

document.getElementById("player").innerText = "Você: " + escolhaJogador;
document.getElementById("cpu").innerText = "Computador: " + escolhaCPU;

let resultado = "";

if(escolhaJogador === escolhaCPU){
resultado = "Empate!";
}

else if(
(escolhaJogador === "pedra" && escolhaCPU === "tesoura") ||
(escolhaJogador === "papel" && escolhaCPU === "pedra") ||
(escolhaJogador === "tesoura" && escolhaCPU === "papel")
){
resultado = "Você venceu!";
}

else{
resultado = "Computador venceu!";
}

document.getElementById("vencedor").innerText = resultado;

}