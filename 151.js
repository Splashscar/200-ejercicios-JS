function generarContraseña() {
  const caracteres = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let pass = "";
  for (let i = 0; i < 8; i++) {
    pass += caracteres.charAt(Math.floor(Math.random() * caracteres.length));
  }
  return pass;
}
console.log(generarContraseña());
