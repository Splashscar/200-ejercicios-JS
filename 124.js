function mayoresQueDiez(arr) {
  let resultado = [];
  for (let num of arr) {
    if (num > 10) resultado.push(num);
  }
  return resultado;
}
console.log(mayoresQueDiez([3, 12, 8, 20, 5]));
