const assert = require("assert");
const {
  catalogo,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango,
} = require("../src/catalogo");

assert.strictEqual(buscarServicio(catalogo, "Consulta general").precio, 60000);
assert.strictEqual(buscarServicio(catalogo, "Gata").precio, 280000);
assert.strictEqual(buscarServicio(catalogo, "Peluquería"), null);

assert.deepStrictEqual(rutaDeServicio(catalogo, "Gata"), [
  "Patitas",
  "Cirugías",
  "Esterilización",
  "Gata",
]);
assert.strictEqual(rutaDeServicio(catalogo, "Peluquería"), null);

const cirugias = catalogo.subcategorias.find(
  (categoria) => categoria.nombre === "Cirugías"
);
assert.strictEqual(precioPaquete(cirugias), 702000);
assert.deepStrictEqual(
  serviciosEnRango(catalogo, 80000, 150000),
  [
    "Consulta a domicilio",
    "Dermatología",
    "Cardiología",
    "Con anestesia",
    "Triple felina",
  ]
);

console.log("Pruebas de búsquedas y paquetes: OK.");
