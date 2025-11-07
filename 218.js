let stock = [
  { nombre: "Camiseta", precio: 20, cantidad: 5 },
  { nombre: "Pantalón", precio: 40, cantidad: 3 }
];

function comprar(item, cant) {
  let producto = stock.find(p => p.nombre === item);
  if (producto && producto.cantidad >= cant) {
    producto.cantidad -= cant;
    console.log(`Compraste ${cant} ${item}. Total: $${producto.precio * cant}`);
  } else console.log("No hay stock suficiente");
}
comprar("Camiseta", 2);
