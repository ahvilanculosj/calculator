// ===== Estado da calculadora =====
export let entrada = "";

// Apagar último dígito
export function apagarUltimo() {
  entrada = entrada.slice(0, -1);
  return entrada;
}

// Apagar tudo
export function apagarTudo() {
  entrada = "";
  return entrada;
}

// ===== Operações básicas =====
export const somar = (a, b) => a + b;
export const subtrair = (a, b) => a - b;
export const multiplicar = (a, b) => a * b;
export const dividir = (a, b) => (b === 0 ? "Erro: divisão por zero" : a / b);
export const percentagem = (a, b) => (a * b) / 100;
