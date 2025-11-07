function convertirTemp(valor, tipo) {
  if (tipo === "C") console.log(`${valor}°C = ${(valor * 9/5 + 32).toFixed(2)}°F`);
  else if (tipo === "F") console.log(`${valor}°F = ${((valor - 32) * 5/9).toFixed(2)}°C`);
}
convertirTemp(30, "C");
