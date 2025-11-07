function contarVocales(palabra) {
  let contador = 0;
  for (let letra of palabra.toLowerCase()) {
    if ("aeiou".includes(letra)) contador++;
  }
  console.log("Cantidad de vocales:", contador);
}
contarVocales("Programacion");
