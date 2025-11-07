let segundos = 5;
let timer = setInterval(() => {
  console.log(segundos);
  segundos--;
  if (segundos < 0) {
    clearInterval(timer);
    console.log("⏰ ¡Tiempo terminado!");
  }
}, 1000);
