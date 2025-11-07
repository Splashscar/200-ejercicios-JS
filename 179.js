let numeros = [2, 5, 8, 13, 22];
let sumaPares = numeros.filter(n => n % 2 === 0).reduce((a, b) => a + b, 0);
console.log(sumaPares);
