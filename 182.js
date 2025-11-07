let usuario = { nombre: "admin", clave: "1234" };

function login(nombre, clave) {
  return nombre === usuario.nombre && clave === usuario.clave
    ? "Acceso permitido"
    : "Acceso denegado";
}

console.log(login("admin", "1234"));
