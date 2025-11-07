function aumentarStock(nombre, cantidad) {
  let item = inventario.find(p => p.producto === nombre);
  if (item) item.stock += cantidad;
}

aumentarStock("Teclado", 2);
console.log(inventario);
