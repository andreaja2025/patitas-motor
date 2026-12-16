const assert = require("assert");
const ListaEnlazada = require("../src/ListaEnlazada");

function verificar(lista, esperados) {
  assert.deepStrictEqual(lista.aArreglo(), esperados);
  assert.strictEqual(lista.obtenerTamanio(), esperados.length);
  assert.strictEqual(lista.tamanio, esperados.length);
  assert.strictEqual(lista.cabeza === null, esperados.length === 0);
  assert.strictEqual(lista.cola === null, esperados.length === 0);

  if (esperados.length > 0) {
    assert.strictEqual(lista.cabeza.dato, esperados[0]);
    assert.strictEqual(lista.cola.dato, esperados[esperados.length - 1]);
    assert.strictEqual(lista.cola.siguiente, null);
  }
}

// 1. Agregar al final en una lista vacía.
let lista = new ListaEnlazada();
lista.agregarAlFinal("vacío");
verificar(lista, ["vacío"]);
assert.strictEqual(lista.cabeza, lista.cola);

// 2. Agregar al final a una lista con un nodo.
lista.agregarAlFinal("uno");
verificar(lista, ["vacío", "uno"]);

// 3. Agregar al final a una lista con varios nodos.
lista.agregarAlFinal("varios");
verificar(lista, ["vacío", "uno", "varios"]);

// 4. Agregar al inicio en una lista vacía.
lista = new ListaEnlazada();
lista.agregarAlInicio("vacío");
verificar(lista, ["vacío"]);
assert.strictEqual(lista.cabeza, lista.cola);

// 5. Agregar al inicio a una lista con un nodo.
lista.agregarAlInicio("uno");
verificar(lista, ["uno", "vacío"]);

// 6. Agregar al inicio a una lista con varios nodos.
lista.agregarAlInicio("varios");
verificar(lista, ["varios", "uno", "vacío"]);

console.log("Pruebas de ListaEnlazada: seis casos correctos.");
