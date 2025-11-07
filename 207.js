function masRepetido(arr) {
  const mapa = {};
  for (let num of arr) mapa[num] = (mapa[num] || 0) + 1;
  let mayor = 0, valor;
  for (let num in mapa) {
    if (mapa[num] > mayor) {
      mayor = mapa[num];
      valor = num;
    }
  }
  console.log(`Más repetido: ${valor}`);
}
masRepetido([1,2,2,3,3,3,4]);
