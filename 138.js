function formatoTitulo(texto) {
  return texto
    .split(" ")
    .map(p => p.charAt(0).toUpperCase() + p.slice(1).toLowerCase())
    .join(" ");
}
console.log(formatoTitulo("bienvenido al mundo de javascript"));
