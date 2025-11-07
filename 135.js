function totalCarrito(carrito) {
  let total = 0;
  for (let producto of carrito) total += producto.precio * producto.cantidad;
  return total;
}
let carrito = [
  { nombre: "Camisa", precio: 30, cantidad: 2 },
  { nombre: "Pantalón", precio: 50, cantidad: 1 }
];
console.log(totalCarrito(carrito));
