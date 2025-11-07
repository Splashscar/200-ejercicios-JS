function numerosUnicos(cantidad, max) {
  let numeros = new Set();
  while (numeros.size < cantidad) {
    numeros.add(Math.floor(Math.random() * max) + 1);
  }
  return [...numeros];
}

console.log(numerosUnicos(5, 10));
