const readline = require(`readline-sync`)


//Verificador de Número positivo, negativo ou zero EX01//

let numero = -5

if (numero > 0) {
    console.log("Número positivo")
} else if (numero < 0) {
    console.log("Número negativo")
} else {
    console.log("Zero")
}