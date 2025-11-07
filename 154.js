let carrito = [];

function agregarAlCarrito(nombre, precio, cantidad) {
  carrito.push({ nombre, precio, cantidad });
}

function totalCarrito() {
  return carrito.reduce((acc, p) => acc + p.precio * p.cantidad, 0);
}

agregarAlCarrito("Camisa", 40, 2);
agregarAlCarrito("Gorra", 20, 1);
console.log("Total: $" + totalCarrito());
