let contador = 0;
for (let i = 0; i < 10; i++) {
  if (lanzarMoneda() === "Cara") contador++;
}
console.log(`Salió "Cara" ${contador} veces`);
