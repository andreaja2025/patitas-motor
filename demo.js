const {
  catalogo,
  listarCatalogo,
  contarServicios,
  rutaDeServicio,
  precioPaquete,
} = require("./src/dominio/catalogo");
const Editor = require("./src/dominio/Editor");
const RegistroClinico = require("./src/dominio/RegistroClinico");

console.log("1. Catálogo de servicios");
catalogo.agregarOftalmologia();
listarCatalogo(catalogo);
console.log(`Servicios totales: ${contarServicios(catalogo)}`);

console.log("\n2. Simulación de la mañana");
require("./src/dominio/simulacion");

console.log("\n3. Corrección con deshacer y rehacer");
const editor = new Editor();
const atendio = { motivo: "Control", costo: 60000 };
editor.agregar("Mía", atendio);
console.log("Registro agregado a Mía.");
editor.deshacer();
console.log(`Mía después de deshacer: ${editor.registro.obtenerHistorial("Mía").obtenerTamanio()}`);
editor.rehacer();
console.log(`Mía después de rehacer: ${editor.registro.obtenerHistorial("Mía").obtenerTamanio()}`);

console.log("\n4. Historiales finales");
const registro = new RegistroClinico();
for (const [mascota, atencion] of [
  ["Lola", { motivo: "Vacunación anual", costo: 85000 }],
  ["Toby", { motivo: "Radiografía", costo: 120000 }],
  ["Mía", { motivo: "Esterilización", costo: 280000 }],
]) {
  registro.registrarAtencion(mascota, atencion);
}
for (const [mascota, historial] of registro.historiales) {
  console.log(`${mascota}: ${historial.obtenerTamanio()} atención(es)`);
}

console.log("\n5. Búsqueda y paquete");
const gata = rutaDeServicio(catalogo, "Gata");
console.log(`Ruta de Gata: ${gata.join(" > ")}`);
const cirugias = catalogo.subcategorias.find(
  (categoria) => categoria.nombre === "Cirugías"
);
console.log(`Precio de paquete Cirugías: $${precioPaquete(cirugias)}`);
