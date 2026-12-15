// Apagar tudo
export const apagarTudo = (entrada) => entrada = "0"

// Apagar último dígito
export const apagarUltimo = (entrada) => Math.trunc(entrada/10)

// Operações
    //Soma
export const somar = (...numbers) => numbers.reduce((acumulador,actual)=> acumulador+actual)

    //Subtracao
export const subtrair = (...numbers) => numbers.reduce((acumulador,actual)=> acumulador-actual)

    //Multiplicacao
export const multiplicar = (...numbers) => numbers.reduce((acumulador,actual)=> acumulador*actual)

    //Divisao
export const dividir = (...numbers) => numbers.reduce((acumulador,actual)=>  acumulador/actual)

    //Percentagem
export const percentagem = (a, b) => (a * b) / 100;