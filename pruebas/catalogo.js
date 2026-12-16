const assert = require("assert");
const {
  catalogo,
  contarServicios,
  listarCatalogo,
  profundidad,
} = require("../src/catalogo");

assert.strictEqual(contarServicios(catalogo), 9);
assert.strictEqual(contarServicios(catalogo.subcategorias[1]), 3);
assert.strictEqual(profundidad(catalogo), 3);

catalogo.agregarOftalmologia();
assert.strictEqual(contarServicios(catalogo), 10);
assert.strictEqual(profundidad(catalogo), 4);

listarCatalogo(catalogo);
console.log("Pruebas de catálogo recursivo: OK.");
