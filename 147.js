let precios = { Mouse: 20, Teclado: 35, Monitor: 120 };

function valorTotal(inventario) {
  return inventario.reduce((acc, p) => acc + precios[p.producto] * p.stock, 0);
}

console.log(valorTotal(inventario));
