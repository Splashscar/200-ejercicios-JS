function formatoTitulo(texto) {
  return texto
    .split(" ")
    .map(palabra => palabra[0].toUpperCase() + palabra.slice(1))
    .join(" ");
}

console.log(formatoTitulo("javascript es poderoso"));
