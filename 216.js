let productos = [];

function registrar(nombre, precio, cantidad) {
  productos.push({ nombre, precio, cantidad });
}

registrar("Mouse", 50, 3);
registrar("Teclado", 80, 2);
console.log(productos);
