const readline = require(`readline-sync`)


//Calculadora de Desconto//

// Calculadora de Desconto

let valorCompra = 350
let desconto = 0
let valorFinal = 0

// Verificando o desconto
if (valorCompra < 500) {
    desconto = 0
} else if (valorCompra >= 200 && valorCompra <= 500) {
    desconto = 0
} else {
    desconto = 0
}

// Calculando o valor final
valorFinal = valorCompra - (valorCompra * desconto / 100)

// Mostrando os resultados
console.log("Valor original: R$ " + valorCompra)
console.log("Desconto: " + desconto + "%")
console.log("Valor final: R$ " + valorFinal)