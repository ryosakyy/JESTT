const { validarLogin, esUsuarioValido, esPasswordValida } = require("./login");

test("login válido admin/1234", () => {
  expect(validarLogin("admin", "1234")).toBe(true);
});

test("login inválido usuario incorrecto", () => {
  expect(validarLogin("wrong", "1234")).toBe(false);
});

test("login inválido password incorrecta", () => {
  expect(validarLogin("admin", "wrong")).toBe(false);
});

test("usuario válido: admin", () => {
  expect(esUsuarioValido("admin")).toBe(true);
});

test("usuario inválido: corto", () => {
  expect(esUsuarioValido("ab")).toBe(false);
});

test("password válida: 1234", () => {
  expect(esPasswordValida("1234")).toBe(true);
});

test("password inválida: corta", () => {
  expect(esPasswordValida("123")).toBe(false);
});