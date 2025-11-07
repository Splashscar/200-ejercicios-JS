function buscarUsuario(nombre) {
  return usuarios.find(u => u.nombre === nombre) || "No encontrado";
}
console.log(buscarUsuario("Laura"));
