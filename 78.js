let num = 7;
let esPrimo = true;

for (let i = 2; i < num; i++) {
  if (num % i === 0) {
    esPrimo = false;
    break;
  }
}
console.log(esPrimo ? "Primo" : "No primo");
