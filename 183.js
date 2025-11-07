let tareas = [];

function agregarTarea(tarea) {
  tareas.push({ nombre: tarea, completada: false });
}

function completarTarea(indice) {
  tareas[indice].completada = true;
}

agregarTarea("Estudiar JS");
agregarTarea("Practicar 20 ejercicios");
completarTarea(0);
console.log(tareas);
