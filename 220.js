let tareas = [];

function agregarTarea(tarea) {
  tareas.push({ tarea, completada: false });
}

function completarTarea(index) {
  if (tareas[index]) tareas[index].completada = true;
}

function mostrarTareas() {
  tareas.forEach((t, i) => console.log(`${i + 1}. ${t.tarea} - ${t.completada ? "✔️" : "❌"}`));
}

agregarTarea("Estudiar JavaScript");
agregarTarea("Hacer ejercicios");
completarTarea(0);
mostrarTareas();
