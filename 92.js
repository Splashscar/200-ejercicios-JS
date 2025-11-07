function esPalindromo(palabra) {
  palabra = palabra.toLowerCase();
  return palabra === palabra.split("").reverse().join("");
}
console.log(esPalindromo("ana"));
