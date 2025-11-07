function esPalindromo(palabra) {
  palabra = palabra.toLowerCase();
  let invertida = "";
  for (let i = palabra.length - 1; i >= 0; i--) {
    invertida += palabra[i];
  }
  console.log(palabra === invertida ? "Es palíndromo" : "No es palíndromo");
}
esPalindromo("anilina");
