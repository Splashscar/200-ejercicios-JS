function contienePalabra(frase, palabra) {
  return frase.toLowerCase().includes(palabra.toLowerCase());
}

console.log(contienePalabra("El código es arte", "arte"));
