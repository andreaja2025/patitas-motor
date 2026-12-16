const assert = require("assert");
const Editor = require("../src/Editor");

const editor = new Editor();

const a = { motivo: "A" };
const b = { motivo: "B" };
const c = { motivo: "C" };

editor.agregar("Lola", a);
assert.deepStrictEqual(editor.registro.obtenerHistorial("Lola").aArreglo(), [a]);

editor.agregar("Lola", b);
assert.deepStrictEqual(editor.registro.obtenerHistorial("Lola").aArreglo(), [a, b]);

editor.eliminar("Lola", (atencion) => atencion === a);
assert.deepStrictEqual(editor.registro.obtenerHistorial("Lola").aArreglo(), [b]);

assert.strictEqual(editor.deshacer(), true);
assert.deepStrictEqual(editor.registro.obtenerHistorial("Lola").aArreglo(), [a, b]);

assert.strictEqual(editor.deshacer(), true);
assert.deepStrictEqual(editor.registro.obtenerHistorial("Lola").aArreglo(), [a]);

assert.strictEqual(editor.rehacer(), true);
assert.deepStrictEqual(editor.registro.obtenerHistorial("Lola").aArreglo(), [a, b]);

editor.agregar("Lola", c);
assert.deepStrictEqual(editor.registro.obtenerHistorial("Lola").aArreglo(), [a, b, c]);

assert.strictEqual(editor.rehacer(), false);
assert.deepStrictEqual(editor.registro.obtenerHistorial("Lola").aArreglo(), [a, b, c]);

assert.strictEqual(editor.deshacerPila.estaVacia(), false);
assert.strictEqual(editor.rehacerPila.estaVacia(), true);

console.log("Pruebas de Editor: deshacer, rehacer y acción nueva correctos.");
