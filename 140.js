function contarSinEspacios(texto) {
  return texto.replace(/\s/g, "").length;
}
console.log(contarSinEspacios("Hola mundo en JS"));
