function contarPalabras(frase) {
  let palabras = frase.toLowerCase().split(/\s+/);
  let conteo = {};
  for (let palabra of palabras) {
    conteo[palabra] = (conteo[palabra] || 0) + 1;
  }
  return conteo;
}
console.log(contarPalabras("el código es arte y el arte es código"));
