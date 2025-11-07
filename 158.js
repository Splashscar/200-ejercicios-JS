function sinRepetidos(arr) {
  return [...new Set(arr)];
}
console.log(sinRepetidos([1, 2, 2, 3, 4, 4, 5]));
