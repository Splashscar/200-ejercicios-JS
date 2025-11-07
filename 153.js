function contarMayores(arr, valor) {
  return arr.filter(n => n > valor).length;
}
console.log(contarMayores([10, 25, 30, 5, 18], 15));
