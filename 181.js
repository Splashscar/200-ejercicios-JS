function calculadoraCientifica(a, b, operacion) {
  switch (operacion) {
    case "suma": return a + b;
    case "resta": return a - b;
    case "multiplicacion": return a * b;
    case "division": return b !== 0 ? a / b : "No se puede dividir por cero";
    case "potencia": return Math.pow(a, b);
    case "raiz": return Math.sqrt(a);
    default: return "Operación inválida";
  }
}
console.log(calculadoraCientifica(9, 2, "potencia"));
