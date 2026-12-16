const assert = require("assert");
const ListaEnlazada = require("../src/ListaEnlazada");

const lista = new ListaEnlazada();
lista.agregarAlFinal({ motivo: "Primera", costo: 100 });
lista.agregarAlFinal({ motivo: "Segunda", costo: 250 });
lista.agregarAlFinal({ motivo: "Tercera", costo: 400 });

assert.strictEqual(lista.tamanioRecursivo(), lista.obtenerTamanio());
assert.strictEqual(lista.costoTotalRecursivo(), 750);
assert.strictEqual(
  lista.buscarRecursivo((dato) => dato.motivo === "Segunda").costo,
  250
);
assert.strictEqual(
  lista.buscarRecursivo((dato) => dato.motivo === "Inexistente"),
  null
);

console.log("Historial recursivo al revés:");
lista.imprimirAlReves();

const grande = new ListaEnlazada();
let desbordamiento = null;

for (let i = 0; i < 100000; i += 1) {
  grande.agregarAlFinal({ costo: 1 });
}

try {
  grande.tamanioRecursivo();
} catch (error) {
  desbordamiento = error;
}

assert.ok(desbordamiento instanceof RangeError);
console.log(`Prueba de 100.000 nodos: ${desbordamiento.name}`);
