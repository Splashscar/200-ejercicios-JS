function clasificarEdad(edad) {
  if (edad < 12) return "Niño";
  else if (edad < 18) return "Adolescente";
  else if (edad < 60) return "Adulto";
  else return "Anciano";
}
console.log(clasificarEdad(25));
