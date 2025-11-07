let numeroSecreto = Math.floor(Math.random() * 10) + 1;
let intento = 5;

if (intento === numeroSecreto) console.log("¡Adivinaste!");
else console.log(`Fallaste, el número era ${numeroSecreto}`);
