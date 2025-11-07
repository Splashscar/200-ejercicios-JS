function eliminarUsuario(nombre) {
  usuarios = usuarios.filter(u => u.nombre !== nombre);
}
eliminarUsuario("Camilo");
console.log(usuarios);
