let personas = [
  { nombre: "Ana", edad: 20 },
  { nombre: "Luis", edad: 25 },
  { nombre: "Pedro", edad: 30 }
];

function promedioEdades(personas) {
  return personas.reduce((acc, p) => acc + p.edad, 0) / personas.length;
}
console.log(promedioEdades(personas));
