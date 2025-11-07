const usuario = "admin";
const contraseña = "1234";

function login(user, pass) {
  console.log(user === usuario && pass === contraseña ? "Acceso concedido" : "Acceso denegado");
}
login("admin", "1234");
