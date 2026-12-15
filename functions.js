// Apagar tudo
export const apagarTudo = (entrada) => entrada = "0"

// Apagar último dígito
export const apagarUltimo = (entrada) => Math.trunc(entrada/10)

// Operações
export const somar = (a, b) => a + b;
export const subtrair = (a, b) => a - b;
export const multiplicar = (a, b) => a * b;
export const dividir = (a, b) => (b === 0 ? "Erro: divisão por zero" : a / b);
export const percentagem = (a, b) => (a * b) / 100;