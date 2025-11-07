let inventario = [
  { producto: "Mouse", stock: 10 },
  { producto: "Teclado", stock: 5 }
];

function agregarProducto(nombre, cantidad) {
  inventario.push({ producto: nombre, stock: cantidad });
}

agregarProducto("Monitor", 3);
console.log(inventario);
