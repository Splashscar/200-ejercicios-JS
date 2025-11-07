function puedeVotar(edad, nacionalidad) {
  if (edad >= 18 && nacionalidad === "colombiano") return true;
  return false;
}
console.log(puedeVotar(19, "colombiano"));
