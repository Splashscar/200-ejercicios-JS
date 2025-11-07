function validarCorreo(correo) {
  return correo.includes("@") && correo.includes(".");
}

console.log(validarCorreo("maestro@gmail.com"));
