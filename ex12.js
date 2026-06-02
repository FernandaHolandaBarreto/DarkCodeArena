let numeros = [5, -2, 8, 0, 3, -1, 7, -4, 2, 6];
let positivos = 0;

for (let i = 0; i < 10; i++) {

    if (numeros[i] > 0) {
        positivos = positivos + 1;
    }

}

console.log("Quantidade de números positivos: " + positivos);