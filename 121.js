function calculadora(a, b, operacion) {
  switch (operacion) {
    case "suma": return a + b;
    case "resta": return a - b;
    case "multiplicacion": return a * b;
    case "division": return b !== 0 ? a / b : "Error: división por cero";
    default: return "Operación no válida";
  }
}

console.log(calculadora(8, 4, "multiplicacion"));
