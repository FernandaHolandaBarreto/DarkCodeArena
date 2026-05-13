// Soma dos números pares de 1 até 100

let soma = 0

for (let i = 1; i <= 100; i++) {

    if (i % 2 == 0) {
        soma = soma + i
    }

}

//% é: resto da divisão ex: 4 % 2 resultado = 0 ou seja é numero par

console.log("A soma dos números pares é: " + soma)