let estudiantes = [];

function agregarEstudiante(nombre, nota) {
  estudiantes.push({ nombre, nota });
}

function promedioNotas() {
  let suma = 0;
  for (let e of estudiantes) suma += e.nota;
  return (suma / estudiantes.length).toFixed(2);
}

agregarEstudiante("Pedro", 4.5);
agregarEstudiante("Sofía", 3.8);
console.log("Promedio:", promedioNotas());
