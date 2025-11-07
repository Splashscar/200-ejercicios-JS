function login(usuario, clave) {
  const usuarioValido = "admin";
  const claveValida = "1234";

  if (usuario === usuarioValido && clave === claveValida) return "Acceso permitido";
  return "Credenciales incorrectas";
}
console.log(login("admin", "1234"));
