const { esPrimo, contarPrimosHasta } = require("./primos");

test("verifica que 2 es primo", () => {
  expect(esPrimo(2)).toBe(true);
});

test("verifica que 4 no es primo", () => {
  const result = esPrimo(4);
  expect(result).toBe(false);
});

test("verifica que 17 es primo", () => {
  const result = esPrimo(17);
  expect(result).toBe(true);
});

test("cuenta primos hasta 10 (deben ser 4)", () => {
  const result = contarPrimosHasta(10);
  expect(result).toBe(4);
});