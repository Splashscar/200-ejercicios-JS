function contarLetra(texto, letra) {
  let contador = 0;
  for (let l of texto) {
    if (l.toLowerCase() === letra.toLowerCase()) contador++;
  }
  return contador;
}

console.log(contarLetra("banana", "a"));
