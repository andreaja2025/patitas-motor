# Patitas Motor v1.0

Motor académico de la clínica Patitas construido durante tres sesiones. Integra historiales clínicos, recepción con prioridad, deshacer y rehacer, catálogo recursivo y una demostración final.

## Requisitos

- Node.js
- Git

## Estructuras

- `src/estructuras/Nodo.js`: nodo enlazado con dato y siguiente.
- `src/estructuras/ListaEnlazada.js`: historial con cabeza, cola y operaciones iterativas y recursivas.
- `src/estructuras/Cola.js`: cola FIFO reutilizando nodos.
- `src/estructuras/Pila.js`: pila LIFO reutilizando nodos.
- `src/dominio/RegistroClinico.js`: histórico por nombre de mascota.
- `src/dominio/Recepcion.js`: urgencias y consultas generales con dos colas.
- `src/dominio/Editor.js`: acciones reversibles con dos pilas.
- `src/dominio/catalogo.js`: catálogo anidado y funciones recursivas.

Las rutas originales bajo `src/` permanecen como módulos compatibles.

## Ejecutar

```bash
node demo.js
node src/reporte.js
node src/dominio/simulacion.js
node pruebas/todo.js
```

También pueden ejecutarse las pruebas individuales:

```bash
node pruebas/nodos.js
node pruebas/lista.js
node pruebas/correccion.js
node pruebas/cola.js
node pruebas/editor.js
node pruebas/catalogo.js
node pruebas/catalogo-busqueda.js
node pruebas/lista-recursiva.js
```

## Complejidad

| Operación | Complejidad |
|---|---:|
| Agregar al inicio/final de la lista | O(1) |
| Buscar/eliminar en la lista | O(n) |
| Acceder por índice en arreglo | O(1) |
| Encolar/desencolar en cola enlazada | O(1) |
| Apilar/desapilar/ver tope en pila | O(1) |
| Registrar atención | O(1) agregado al final |
| Deshacer/rehacer | O(n) si requiere restaurar una posición |
| Recorrer catálogo recursivamente | O(n servicios + subcategorías) |
| Operaciones recursivas de lista | Tiempo O(n), memoria O(n) |
