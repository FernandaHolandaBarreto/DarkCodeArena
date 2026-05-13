// Maior Número

const readline = require("readline-sync")

console.log("========= MAIOR NÚMERO =========")

let primeiroNumero = Number(readline.question("Digite o primeiro número: "))
let segundoNumero = Number(readline.question("Digite o segundo número: "))
let terceiroNumero = Number(readline.question("Digite o terceiro número: "))

let maior = primeiroNumero

if (segundoNumero > maior) {
    maior = segundoNumero
}

if (terceiroNumero > maior) {
    maior = terceiroNumero
}

console.log("")
console.log("O maior número é: " + maior)