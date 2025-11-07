function todosPositivos(arr) {
  return arr.every(num => num > 0);
}
console.log(todosPositivos([2, 5, 7, 9]));
