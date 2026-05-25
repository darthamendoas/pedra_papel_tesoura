function mens(msg){
    document.querySelector("#mensagem").innerHTML=msg
}
function jogo(){
    inimigo =Math.floor(Math.random()*3)+1
    if (lance===1 && inimigo===1||lance===2 && inimigo===2 || lance===3&&inimigo===3){
        mens("Empate,tente novamente...")
    }
    else if (lance===1 && inimigo===2){
        mens("Papel encircula pedra,ganhei!")
    }
    else if (lance===1 && inimigo===3){
        mens("Pedra destroi tesoura,voce ganhou!")
    }
    else if (lance===2 && inimigo===1){
        mens("Papel encircula pedra,voce ganhou!")
    }
    else if (lance===2 && inimigo===3){
        mens("Papel e cortado por tesoura,ganhei!")
    }
    else if (lance===3 && inimigo===1){
        mens("Tesoura e destruida por pedra,ganhei!")
    }
    else if (lance===3 && inimigo===2){
        mens("Tesoura corta papel,voce ganhou!")
    }
}
document.querySelector("#Pedra").onclick=function(){
    lance=1
    jogo()
}
document.querySelector("#Papel").onclick=function(){
    lance=2
    jogo()
}
document.querySelector("#Tesoura").onclick=function(){
    lance=3
    jogo()
}