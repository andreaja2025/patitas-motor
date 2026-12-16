const Nodo = require("../src/Nodo");

const vacunacion = new Nodo({
  fecha: "02/02",
  motivo: "Vacunación anual",
  veterinario: "Dra. Ríos",
  costo: 85000,
});

const controlPeso = new Nodo({
  fecha: "15/03",
  motivo: "Control de peso",
  veterinario: "Dr. Gómez",
  costo: 40000,
});

const limpiezaDental = new Nodo({
  fecha: "20/05",
  motivo: "Limpieza dental",
  veterinario: "Dra. Ríos",
  costo: 150000,
});

vacunacion.siguiente = controlPeso;
controlPeso.siguiente = limpiezaDental;

const cabeza = vacunacion;
let actual = cabeza;
let costoTotal = 0;

console.log("Historial de Lola:");
while (actual !== null) {
  console.log(
    `${actual.dato.fecha} - ${actual.dato.motivo} - ${actual.dato.veterinario} - $${actual.dato.costo}`
  );
  actual = actual.siguiente;
}

actual = cabeza;
while (actual !== null) {
  costoTotal += actual.dato.costo;
  actual = actual.siguiente;
}

console.log(`Costo total: $${costoTotal}`);

// Simulación del caso de un enlace perdido.
vacunacion.siguiente = null;
actual = cabeza;
let atencionesRecorridas = 0;
while (actual !== null) {
  atencionesRecorridas += 1;
  actual = actual.siguiente;
}
console.log(
  `Enlace perdido: el recorrido solo alcanza ${atencionesRecorridas} atención(es).`
);
