function calcularEdad(fechaNacimiento) {
  let nacimiento = new Date(fechaNacimiento);
  let hoy = new Date();
  let edad = hoy.getFullYear() - nacimiento.getFullYear();
  if (
    hoy.getMonth() < nacimiento.getMonth() ||
    (hoy.getMonth() === nacimiento.getMonth() && hoy.getDate() < nacimiento.getDate())
  ) {
    edad--;
  }
  return edad;
}
console.log(calcularEdad("2000-10-15"));
