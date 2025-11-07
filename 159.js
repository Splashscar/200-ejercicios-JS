let tareas = [];

function agregarTarea(nombre) {
  tareas.push({ nombre, completada: false });
}

function completarTarea(nombre) {
  let tarea = tareas.find(t => t.nombre === nombre);
  if (tarea) tarea.completada = true;
}

agregarTarea("Estudiar JS");
agregarTarea("Practicar bucles");
completarTarea("Estudiar JS");
console.log(tareas);
