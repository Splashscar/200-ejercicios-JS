function precioFinal(base, impuestos) {
  let total = base;
  for (let imp of impuestos) total += base * (imp / 100);
  return total;
}
console.log(precioFinal(100, [5, 10, 19]));
