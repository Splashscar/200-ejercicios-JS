let inventario = [
  { producto: "Camisa", stock: 5 },
  { producto: "Zapatos", stock: 3 }
];

function actualizarStock(nombre, cantidad) {
  let item = inventario.find(i => i.producto === nombre);
  if (item) item.stock += cantidad;
  return inventario;
}

console.log(actualizarStock("Camisa", 2));
