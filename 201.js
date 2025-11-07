function triangulo(base, altura, lado1, lado2, lado3) {
  const area = (base * altura) / 2;
  const perimetro = lado1 + lado2 + lado3;
  console.log(`Área: ${area}, Perímetro: ${perimetro}`);
}
triangulo(10, 5, 10, 10, 10);
