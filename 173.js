function contarPalabras(frase) {
  return frase.trim().split(/\s+/).length;
}

console.log(contarPalabras("JavaScript es genial"));
