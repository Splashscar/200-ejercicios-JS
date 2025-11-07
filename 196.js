let productos = [];

function agregarProducto(nombre, precio) {
  productos.push({ nombre, precio });
}

function mostrarProductos() {
  productos.forEach(p => console.log(`${p.nombre}: $${p.precio}`));
}

agregarProducto("Mouse", 40000);
agregarProducto("Teclado", 70000);
mostrarProductos();
