function calculadora(a, b, operacion) {
  switch (operacion) {
    case "+": return a + b;
    case "-": return a - b;
    case "*": return a * b;
    case "/": return b !== 0 ? a / b : "División por cero";
    default: return "Operación inválida";
  }
}
console.log(calculadora(10, 2, "*"));
