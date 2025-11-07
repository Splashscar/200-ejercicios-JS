function tareasCompletadas() {
  return tareas.filter(t => t.completada);
}
console.log(tareasCompletadas());
