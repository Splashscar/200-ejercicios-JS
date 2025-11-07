function productoMasCaro() {
  return carrito.reduce((max, p) => (p.precio > max.precio ? p : max));
}
console.log(productoMasCaro());
