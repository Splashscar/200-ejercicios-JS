function calculadora(a, b, opcion) {
  switch (opcion) {
    case 1: return a + b;
    case 2: return a - b;
    case 3: return a * b;
    case 4: return b !== 0 ? a / b : "No se puede dividir por cero";
    default: return "Opción inválida";
  }
}

console.log(calculadora(10, 2, 3)); // Multiplicación
