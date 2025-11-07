let notas = [3.8, 4.5, 2.9, 5.0, 4.2];
let promedio = notas.reduce((a, b) => a + b, 0) / notas.length;
let max = Math.max(...notas);
console.log(`Promedio: ${promedio.toFixed(2)} | Nota más alta: ${max}`);
