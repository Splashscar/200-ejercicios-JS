function totalCompra(precio, cantidad) {
  let subtotal = precio * cantidad;
  let descuento = subtotal > 100 ? subtotal * 0.1 : 0;
  return subtotal - descuento;
}
console.log(totalCompra(25, 5));
