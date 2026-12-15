import {
  apagarUltimo,
  apagarTudo,
  somar,
  subtrair,
  multiplicar,
  dividir,
  percentagem,
} from "./functions.ts";

console.log("==========================");
console.log("========= Testes =========");
console.log("==========================");
console.log("Soma:", somar(1, 2, 3, 4, 5));
console.log("Subtração:", subtrair(1, 2, 3, 4, 5));
console.log("Multiplicação:", multiplicar(1, 2, 3, 4, 5));
console.log("Divisão:", dividir(1, 2, 3, 4, 5));
console.log("Percentagem (10% de 200):", percentagem(10, 200));
console.log("Apagar Tudo: ", apagarTudo(123));
console.log("Apagar Ultimo:", apagarUltimo(123));
console.log("==========================");
console.log("==========================");