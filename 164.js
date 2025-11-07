let saldo = 100000;

function banco(accion, cantidad) {
  if (accion === "depositar") saldo += cantidad;
  else if (accion === "retirar" && cantidad <= saldo) saldo -= cantidad;
  else if (accion === "retirar" && cantidad > saldo) return "Fondos insuficientes";
  return `Saldo actual: ${saldo}`;
}

console.log(banco("depositar", 50000));
console.log(banco("retirar", 30000));
