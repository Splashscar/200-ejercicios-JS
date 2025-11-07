let hoy = new Date();
let finAnio = new Date(hoy.getFullYear(), 11, 31);
let diferencia = finAnio - hoy;
let diasRestantes = Math.ceil(diferencia / (1000 * 60 * 60 * 24));
console.log("Días restantes:", diasRestantes);
