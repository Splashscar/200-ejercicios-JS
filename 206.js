function dados() {
  const d1 = Math.floor(Math.random() * 6) + 1;
  const d2 = Math.floor(Math.random() * 6) + 1;
  console.log(`Dado 1: ${d1}, Dado 2: ${d2}, Total: ${d1 + d2}`);
}
dados();
