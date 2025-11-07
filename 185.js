let nombres = ["Luna", "Kai", "Raven", "Ezio", "Noa"];
let apellidos = ["Shadow", "Blaze", "Nox", "Drake", "Vale"];

function generarNombre() {
  let nombre = nombres[Math.floor(Math.random() * nombres.length)];
  let apellido = apellidos[Math.floor(Math.random() * apellidos.length)];
  return `${nombre} ${apellido}`;
}

console.log(generarNombre());
