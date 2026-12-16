# Patitas Motor

Motor clínico v0.1 para gestionar los historiales enlazados de las mascotas de la clínica Patitas.

## Requisitos

- Node.js
- Git

## Estructuras

- `src/Nodo.js`: representa una atención clínica y enlaza con el siguiente nodo.
- `src/ListaEnlazada.js`: administra cabeza, cola y tamaño; permite agregar, recorrer, buscar, insertar y eliminar.
- `src/RegistroClinico.js`: compone una lista enlazada por cada mascota.
- `src/reporte.js`: carga los datos y genera el reporte de historiales.

## Ejecutar

```bash
node pruebas/nodos.js
node pruebas/lista.js
node pruebas/correccion.js
node src/reporte.js
```

El repositorio público contiene el trabajo de los cuatro MiniRetos de la sesión de listas enlazadas.