const readline = require(`readline-sync`)

//Sistema de Aprovação de Aluno//

let nota = 10

if (nota >= 8) {
    console.log("Aluno aprovado")
} else if (nota >= 6 && nota < 8) {
    console.log("Aluno em recuperação")
} else {
    console.log("Aluno reprovado")
}