const assert = require("assert");
const ListaEnlazada = require("../src/ListaEnlazada");

function verificar(lista, esperados) {
  assert.deepStrictEqual(lista.aArreglo(), esperados);
  assert.strictEqual(lista.tamanio, esperados.length);

  if (esperados.length === 0) {
    assert.strictEqual(lista.cabeza, null);
    assert.strictEqual(lista.cola, null);
  } else {
    assert.strictEqual(lista.cabeza.dato, esperados[0]);
    assert.strictEqual(lista.cola.dato, esperados[esperados.length - 1]);
    assert.strictEqual(lista.cola.siguiente, null);
  }
}

let lista = new ListaEnlazada();

// Lista vacía: eliminar no cambia nada.
assert.strictEqual(lista.eliminar((dato) => dato === "A"), null);
verificar(lista, []);

// Buscar en una lista.
lista.agregarAlFinal("A");
lista.agregarAlFinal("B");
lista.agregarAlFinal("C");
assert.strictEqual(lista.buscar((dato) => dato === "B"), "B");
assert.strictEqual(lista.buscar((dato) => dato === "X"), null);

// Insertar después de la cola.
assert.strictEqual(
  lista.insertarDespuesDe((dato) => dato === "C", "D"),
  true
);
verificar(lista, ["A", "B", "C", "D"]);

// Eliminar la cabeza.
assert.strictEqual(lista.eliminar((dato) => dato === "A"), "A");
verificar(lista, ["B", "C", "D"]);

// Eliminar un nodo intermedio.
assert.strictEqual(lista.eliminar((dato) => dato === "C"), "C");
verificar(lista, ["B", "D"]);

// Eliminar la cola.
assert.strictEqual(lista.eliminar((dato) => dato === "D"), "D");
verificar(lista, ["B"]);
assert.strictEqual(lista.cola.siguiente, null);

// Eliminar el único nodo.
assert.strictEqual(lista.eliminar((dato) => dato === "B"), "B");
verificar(lista, []);

// Eliminar algo inexistente no modifica la lista.
lista.agregarAlFinal("A");
lista.agregarAlFinal("B");
assert.strictEqual(lista.eliminar((dato) => dato === "Z"), null);
verificar(lista, ["A", "B"]);

console.log("Pruebas de corrección: casos borde correctos.");
