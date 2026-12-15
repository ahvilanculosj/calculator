// Apagar tudo
export const apagarTudo = (entrada: number): number=> 0;

// Apagar último dígito
export const apagarUltimo = (entrada:number):number => Math.trunc(entrada / 10);

// Operações
//Soma
export const somar = (...numbers: number[]):number =>
  numbers.reduce((acumulador, actual) => acumulador + actual);

//Subtracao
export const subtrair = (...numbers:number[]):number =>
  numbers.reduce((acumulador, actual) => acumulador - actual);

//Multiplicacao
export const multiplicar = (...numbers:number[]):number =>
  numbers.reduce((acumulador, actual) => acumulador * actual);

//Divisao
export const dividir = (...numbers:number[]):number =>
  numbers.reduce((acumulador, actual) => acumulador / actual);

//Percentagem
export const percentagem = (a:number, b:number):number => (a * b) / 100;