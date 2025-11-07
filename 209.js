function contarPares(arr) {
  let pares = arr.filter(n => n % 2 === 0);
  console.log("Cantidad de pares:", pares.length);
}
contarPares([1,2,3,4,5,6,8,9]);
