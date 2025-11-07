function contiene(palabra, subcadena) {
  return palabra.toLowerCase().includes(subcadena.toLowerCase());
}
console.log(contiene("Programación", "grama"));
