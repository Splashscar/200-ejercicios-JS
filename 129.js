function extremos(arr) {
  return {
    mayor: Math.max(...arr),
    menor: Math.min(...arr)
  };
}
console.log(extremos([10, 3, 25, 7, 2]));
