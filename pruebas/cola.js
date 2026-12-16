const assert = require("assert");
const Cola = require("../src/Cola");

const turnos = [
  { mascota: "Lola", tutor: "Ana", horaLlegada: "08:00", motivo: "Vacuna" },
  { mascota: "Toby", tutor: "Bruno", horaLlegada: "08:05", motivo: "Cojera" },
  { mascota: "Mía", tutor: "Carla", horaLlegada: "08:10", motivo: "Control" },
  { mascota: "Max", tutor: "David", horaLlegada: "08:15", motivo: "Piel" },
  { mascota: "Nala", tutor: "Elena", horaLlegada: "08:20", motivo: "Desparasitación" },
];

const cola = new Cola();
for (const turno of turnos) {
  cola.encolar(turno);
}

assert.strictEqual(cola.tamanio(), 5);
assert.strictEqual(cola.verFrente(), turnos[0]);

for (const turno of turnos) {
  assert.strictEqual(cola.desencolar(), turno);
}

assert.strictEqual(cola.tamanio(), 0);
assert.strictEqual(cola.frente, null);
assert.strictEqual(cola.final, null);
assert.strictEqual(cola.desencolar(), null);

console.log("Pruebas de Cola: cinco turnos FIFO y cola vacía correctos.");

const cantidad = 100000;
const colaMedicion = new Cola();

console.time("Cola enlazada: encolar y desencolar 100.000");
for (let i = 0; i < cantidad; i += 1) {
  colaMedicion.encolar(i);
}
while (!colaMedicion.estaVacia()) {
  colaMedicion.desencolar();
}
console.timeEnd("Cola enlazada: encolar y desencolar 100.000");

const arregloMedicion = [];

console.time("Arreglo push/shift: encolar y desencolar 100.000");
for (let i = 0; i < cantidad; i += 1) {
  arregloMedicion.push(i);
}
while (arregloMedicion.length > 0) {
  arregloMedicion.shift();
}
console.timeEnd("Arreglo push/shift: encolar y desencolar 100.000");
