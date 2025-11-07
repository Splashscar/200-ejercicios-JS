function crearPersona(nombre, edad, ciudad) {
  return {
    nombre,
    edad,
    ciudad,
    presentarse() {
      return `Hola, soy ${this.nombre} de ${this.ciudad} y tengo ${this.edad} años.`;
    }
  };
}
let persona = crearPersona("Camilo", 21, "Bogotá");
console.log(persona.presentarse());
