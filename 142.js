let usuarios = [];

function registrarUsuario(nombre, edad) {
  usuarios.push({ nombre, edad });
}

registrarUsuario("Camilo", 21);
registrarUsuario("Laura", 19);
console.log(usuarios);
