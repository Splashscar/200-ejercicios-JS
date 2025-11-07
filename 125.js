function contarPares(arr) {
  let contador = 0;
  for (let num of arr) {
    if (num % 2 === 0) contador++;
  }
  return contador;
}
console.log(contarPares([2, 3, 6, 9, 12]));
