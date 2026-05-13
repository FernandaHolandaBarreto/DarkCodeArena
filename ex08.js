//Média da Turma
//Crie um programa que pergunte quantos alunos existem em uma turma.
//Depois disso:
//Leia a nota de cada aluno.
//Calcule a média da turma.
//Informe:
//A média final
//Quantos alunos ficaram acima da média
//Quantos ficaram abaixo da média


console.log("=======MÈDIA DA TURMA======")

// Média da Turma

const readline = require("readline-sync")

console.log("========= MÉDIA DA TURMA =========")

let quantidadeAlunos = Number(readline.question("Quantos alunos tem na turma? "))

let soma = 0

// Pedindo as notas
for (let i = 1; i <= quantidadeAlunos; i++) {

    let nota = Number(readline.question("Digite a nota do aluno " + i + ": "))

    soma = soma + nota
}

// Calculando a média
let media = soma / quantidadeAlunos

console.log("")
console.log("========= RESULTADO =========")
console.log("A média da turma é: " + media)