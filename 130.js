function tienda(precio, cantidad, tieneDescuento) {
  let total = precio * cantidad;
  total += total * 0.19; // IVA 19%
  if (tieneDescuento) total *= 0.9;
  return total.toFixed(2);
}
console.log(tienda(50, 3, true));
