function sinDuplicados(arr) {
  const unicos = [];
  for (let val of arr) if (!unicos.includes(val)) unicos.push(val);
  console.log(unicos);
}
sinDuplicados([1,2,2,3,4,4,5]);
