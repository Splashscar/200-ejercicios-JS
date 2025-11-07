function calcularPropina(total, porcentaje) {
  let propina = (total * porcentaje) / 100;
  return `Propina: ${propina}, Total final: ${total + propina}`;
}
console.log(calcularPropina(50000, 10));
