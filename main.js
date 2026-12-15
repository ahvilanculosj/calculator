import {
  apagarUltimo,
  apagarTudo,
  somar,
  subtrair,
  multiplicar,
  dividir,
  percentagem,
} from "./functions.js";

import { a, b, c, number } from "./data.js";

console.log("==========================");
console.log("========= Testes =========");
console.log("==========================");
console.log("Soma:", somar(a, b));
console.log("Subtração:", subtrair(a, b));
console.log("Multiplicação:", multiplicar(a, b));
console.log("Divisão:", dividir(a, b));
console.log("Divisão por zero:", dividir(a, c));
console.log("Percentagem (10% de 200):", percentagem(a, b));
console.log("Apagar Tudo: ", apagarTudo(number));
console.log("Apagar Ultimo:", apagarUltimo(number));
console.log("==========================");
console.log("==========================");
