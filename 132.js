function filtrarPorLetra(nombres, letra) {
  return nombres.filter(nombre => nombre.startsWith(letra));
}
console.log(filtrarPorLetra(["Ana", "Juan", "Andrés", "María"], "A"));
