let simbolos = ["🍒", "🍋", "🍉", "⭐", "🍀"];
function tragamonedas() {
  let resultado = [];
  for (let i = 0; i < 3; i++) {
    resultado.push(simbolos[Math.floor(Math.random() * simbolos.length)]);
  }
  console.log(resultado.join(" | "));
  return resultado.every(s => s === resultado[0]) ? "🎉 ¡Ganaste!" : "Intenta otra vez";
}
console.log(tragamonedas());
