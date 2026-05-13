//Soma dos Números
//Peça ao usuário para digitar 5 números inteiros.
//Ao final, o programa deverá mostrar:
//A soma de todos os números digitados.

// Soma dos Números

const readline = require("readline-sync")

console.log("========= SOMA DOS NÚMEROS =========")

let primeiroNumero = Number(readline.question("Digite o primeiro número: "))
let segundoNumero = Number(readline.question("Digite o segundo número: "))
let terceiroNumero = Number(readline.question("Digite o terceiro número: "))
let quartoNumero = Number(readline.question("Digite o quarto número: "))
let quintoNumero = Number(readline.question("Digite o quinto número: "))

let soma = primeiroNumero + segundoNumero + terceiroNumero + quartoNumero + quintoNumero

console.log("")
console.log("========= RESULTADO =========")
console.log("Primeiro número: " + primeiroNumero)
console.log("Segundo número: " + segundoNumero)
console.log("Terceiro número: " + terceiroNumero)
console.log("Quarto número: " + quartoNumero)
console.log("Quinto número: " + quintoNumero)

console.log("")
console.log("A soma dos números é: " + soma)