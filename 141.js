function calcularPromedio(notas) {
  let total = notas.reduce((acc, n) => acc + n, 0);
  let promedio = total / notas.length;
  if (promedio >= 4.5) return `Excelente (${promedio.toFixed(1)})`;
  else if (promedio >= 3) return `Aprobado (${promedio.toFixed(1)})`;
  else return `Reprobado (${promedio.toFixed(1)})`;
}

console.log(calcularPromedio([4.2, 3.5, 4.8, 5.0]));
