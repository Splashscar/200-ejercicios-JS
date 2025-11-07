let usuarios = [];

function registrar(nombre, correo) {
  if (!correo.includes("@")) return "Correo inválido";
  usuarios.push({ nombre, correo });
  return "Usuario registrado correctamente";
}

console.log(registrar("Carlos", "carlos@mail.com"));
console.log(usuarios);
