function promedio(notas) {
  let suma = 0;
  for (let nota of notas) suma += nota;
  console.log("Promedio:", suma / notas.length);
}
promedio([4.5, 3.8, 5.0, 4.0]);
