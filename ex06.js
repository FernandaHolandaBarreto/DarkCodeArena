//Tabuada Crie um programa que peça um número inteiro e exiba a tabuada desse
//número de 1 até 10

const readline = require(`readline-sync`)

let numero = readline.questionFloat("Digite um número para ver a tabuada")

for(let i = 1; i <= 10; i++){
    console.log(`${i} x ${numero} = ${i * numero}`)

}

