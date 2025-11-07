function lanzarMoneda() {
  return Math.random() < 0.5 ? "Cara" : "Sello";
}
console.log(lanzarMoneda());
