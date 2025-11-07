function letraDNI(numero) {
  const letras = "TRWAGMYFPDXBNJZSQVHLCKE";
  console.log(`Tu letra es: ${letras[numero % 23]}`);
}
letraDNI(12345678);
