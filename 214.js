function anagramas(p1, p2) {
  const ordenar = str => str.toLowerCase().split("").sort().join("");
  console.log(ordenar(p1) === ordenar(p2) ? "Son anagramas" : "No lo son");
}
anagramas("roma", "amor");
