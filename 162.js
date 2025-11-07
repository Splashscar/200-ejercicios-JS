let carrito = [];
let productos = ["Camisa", "Pantalón", "Zapatos"];
let precios = [50000, 80000, 120000];

function agregarAlCarrito(indice) {
  carrito.push(productos[indice]);
}

agregarAlCarrito(0);
agregarAlCarrito(2);
console.log("Carrito:", carrito.join(", "));
