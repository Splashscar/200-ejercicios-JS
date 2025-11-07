function generarPassword(longitud) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#";
  let pass = "";
  for (let i = 0; i < longitud; i++) pass += chars[Math.floor(Math.random() * chars.length)];
  console.log("Contraseña:", pass);
}
generarPassword(10);
