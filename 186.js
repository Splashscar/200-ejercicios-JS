let candidatos = { A: 0, B: 0, C: 0 };

function votar(opcion) {
  if (candidatos[opcion] !== undefined) candidatos[opcion]++;
  else console.log("Voto inválido");
}

votar("A");
votar("B");
votar("A");
console.log(candidatos);
