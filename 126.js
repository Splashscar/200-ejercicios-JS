function promedioNotas(notas) {
  let total = 0;
  for (let nota of notas) total += nota;
  return total / notas.length;
}
console.log(promedioNotas([4.5, 3.8, 4.0, 5.0]));
