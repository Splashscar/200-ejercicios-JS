let usuarios = [
  { nombre: "Carlos", correo: "carlos@mail.com" },
  { nombre: "Ana", correo: "ana@mail.com" }
];

function buscarUsuario(nombre) {
  return usuarios.find(u => u.nombre === nombre) || "No encontrado";
}

console.log(buscarUsuario("Ana"));
