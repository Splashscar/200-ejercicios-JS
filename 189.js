function contarCaracteres(texto) {
  return texto.replace(/\s+/g, "").length;
}

console.log(contarCaracteres("JavaScript es poderoso"));
