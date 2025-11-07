function mayoresA50(arr) {
  return arr.filter(n => n > 50).length;
}
console.log(mayoresA50([10, 60, 75, 30, 99]));
