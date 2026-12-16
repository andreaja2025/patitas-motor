# Bitácora de Patitas Motor

## MiniReto 1: Nodo manual

Diagrama inicial:

```text
[vacunacion Lola] -> [control de peso Lola] -> [limpieza dental Lola] -> null
      cabeza
```

Enlace perdido:

```text
[vacunacion Lola] -> null    [control de peso Lola] -> [limpieza dental Lola] -> null
      cabeza
```

Al asignar `null` al siguiente de la vacunación, el recorrido pierde la referencia hacia los demás nodos. El nodo cabeza todavía existe, pero control de peso y limpieza dental quedan fuera de la cadena alcanzable.

## MiniReto 2: inserción al inicio y al final

### Lista vacía

```text
antes: cabeza -> null, cola -> null
agregar: cabeza -> [nuevo] <- cola
```

### Lista con un nodo

```text
Al final:
antes: cabeza -> [A] <- cola
después: cabeza -> [A] -> [B] <- cola

Al inicio:
antes: cabeza -> [A] <- cola
después: cabeza -> [B] -> [A] <- cola
```

### Lista con varios nodos

```text
Al final:
cabecera -> [A] -> [B] -> [C] -> null
                                         ^
cola ------------------------------ [D] <- cola

Al inicio:
cabeza -> [D] -> [A] -> [B] -> [C] -> null
  ^                    ^
cabeza              cola
```

Complejidades:

- `agregarAlFinal(dato)`: O(1).
- `agregarAlInicio(dato)`: O(1).
- `recorrer(callback)`: O(n).
- `aArreglo()`: O(n).
- `estaVacia()`: O(1).
- `obtenerTamanio()`: O(1).

## MiniReto 3: búsqueda, inserción y eliminación

### Eliminar la cabeza

```text
antes: cabeza -> [A] -> [B] -> [C] -> null
             ^
después: cabeza -> [B] -> [C] -> null
```

### Eliminar un nodo intermedio

```text
antes: [A] -> [B] -> [C] -> [D] -> null
                  ^
después: [A] -> [B] -> [D] -> null
```

### Eliminar la cola

```text
antes: [A] -> [B] -> [C] -> null
                       ^
después: [A] -> [B] -> null
                     ^
                  nueva cola
```

Complejidades:

- `buscar(condicion)`: O(n).
- `insertarDespuesDe(condicion, dato)`: O(n), porque primero debe encontrar el nodo.
- `eliminar(condicion)`: O(n).

Eliminar la cola requiere recorrer desde la cabeza para conservar una referencia al nodo anterior. En una lista simplemente enlazada no existe un enlace hacia atrás ni una referencia directa al penúltimo nodo; al llegar a la cola se cambia `anterior.siguiente` a `null` y se actualiza `cola`.

## MiniReto 4: comparación entre lista enlazada y arreglo

| Operación | Lista enlazada | Arreglo |
|---|---:|---:|
| Agregar al final | O(1) con referencia a cola | O(1) amortizado; O(n) si reasigna capacidad |
| Agregar al inicio | O(1) | O(n), desplaza los elementos |
| Acceder a la atención número k | O(k) desde la cabeza | O(1) por índice |
| Buscar | O(n) | O(n) |
| Eliminar la primera | O(1) | O(n), desplaza los elementos |

# Bitácora - Sesión 8

## MiniReto 5: cola FIFO

Después de encolar Lola, Toby y Mía:

```text
frente -> [Lola] -> [Toby] -> [Mía] -> null
                            ^
                          final
```

Después de desencolar Lola:

```text
frente -> [Toby] -> [Mía] -> null
                        ^
                      final
```

Al desencolar la cola vacía, `frente` y `final` siguen siendo `null`. La cola también queda válida al quitar el último elemento.

Complejidades:

| Operación | Cola enlazada | Arreglo con push/shift |
|---|---:|---:|
| Encolar / push | O(1) | O(1) amortizado |
| Desencolar / shift | O(1) | O(n), desplaza todos los elementos |
| Ver frente / acceso 0 | O(1) | O(1) |
| Tamaño | O(1) | O(1) |

Medición ejecutada con 100.000 turnos:

- Cola enlazada: 16.456 ms.
- Arreglo con `push` y `shift`: 1.038 s.

La diferencia ocurre al desencolar: en la cola enlazada se cambia una referencia y se elimina el nodo en O(1). En el arreglo, `shift()` elimina el índice cero y debe mover o reindexar los demás elementos, por lo que el costo acumulado es O(n).

## MiniReto 6: recepción con urgencias

Cálculo manual:

| Mascota | Llegada | Inicio | Espera |
|---|---:|---:|---:|
| Toby | 08:00 | 08:00 | 0 |
| Luna | 08:10 | 08:20 | 10 |
| Kira | 08:25 | 08:40 | 15 |
| Rocky | 09:00 | 09:00 | 0 |
| Max | 08:05 | 09:20 | 75 |
| Simón | 08:20 | 09:40 | 80 |
| Nala | 08:40 | 10:00 | 80 |

Orden manual: Toby, Luna, Kira, Rocky, Max, Simón, Nala.

Promedio de urgencias: (10 + 15 + 0) / 3 = 8.33 minutos.

Promedio de generales: (0 + 75 + 80 + 80) / 4 = 58.75 minutos.

Nota: la traza manual usa el consultorio durante 20 minutos por atención. Cuando quedan urgencias por atender, ninguna general puede pasar adelante.

Comparación: el programa coincide con el cálculo manual. El orden obtenido fue Toby, Luna, Kira, Rocky, Max, Simón y Nala, y los promedios coinciden con los cálculos manuales.

## MiniReto 7: pila LIFO y editor reversible

La pila se implementó con nodos porque reutiliza el modelo del proyecto y permite `apilar` y `desapilar` cambiando únicamente el nodo tope y su referencia al siguiente. Todas las operaciones principales son O(1).

Secuencia probada:

| Paso | Acción | Deshacer | Rehacer | Historial |
|---|---|---|---|---|
| Inicial | - | [] | [] | [] |
| 1 | Agregar A | [agregar A] | [] | [A] |
| 2 | Agregar B | [agregar A, agregar B] | [] | [A, B] |
| 3 | Eliminar A | [agregar A, agregar B, eliminar A] | [] | [B] |
| 4 | Deshacer | [agregar A, agregar B] | [eliminar A] | [A, B] |
| 5 | Deshacer | [agregar A] | [eliminar A, agregar B] | [A] |
| 6 | Rehacer | [agregar A, agregar B] | [eliminar A] | [A, B] |
| 7 | Agregar C | [agregar A, agregar B, agregar C] | [] | [A, B, C] |
| 8 | Rehacer vacío | [agregar A, agregar B, agregar C] | [] | [A, B, C] |

## MiniReto 8: tabla de estructuras del motor v0.2

| Estructura | Principio | Uso en Patitas | Operaciones principales |
|---|---|---|---|
| `Nodo` | Referencias encadenadas | Representa una atención o elemento de una estructura dinámica | Acceso directo al dato y siguiente: O(1) |
| `ListaEnlazada` | Secuencial | Historial clínico por mascota | Agregar inicio/final: O(1); buscar/eliminar: O(n) |
| `Cola` | FIFO | Sala general y cola de urgencias | Encolar/desencolar/ver frente: O(1) |
| `Pila` | LIFO | Historial de acciones deshechas y rehacer | Apilar/desapilar/ver tope: O(1) |
| `Recepcion` | Dos FIFO por prioridad | Atiende urgencias antes que consultas generales | Registrar/llamar siguiente: O(1) |
| `Editor` | Acciones reversibles | Corrige registros agregados o eliminados | Deshacer/rehacer: O(n) si requiere localizar o restaurar |

# MiniReto 9: catálogo recursivo

Diseño de `contarServicios`:

- Caso base: la categoría no existe, devuelve 0; una categoría sin subcategorías conserva sus propios servicios.
- Reducción: se pasa a cada subcategoría más pequeña.
- Combinación: se suma el número de servicios propios con los totales de todas las subcategorías.

Diseño de `profundidad`:

- Caso base: categoría sin subcategorías, devuelve 1.
- Redución: buscar la profundidad de cada subcategoría.
- Combinación: tomar el máximo resultado y sumar 1.

Traza de `contarServicios(Cirugías)`:

```text
contarServicios(Cirugías)
  contarServicios(Esterilización)
  contarServicios(Limpieza dental)
  0 + 2 + 1 = 3
```

## MiniReto 10: búsquedas, rutas y paquetes

El caso base de `buscarServicio` es encontrar un servicio propio o agotar todas las subcategorías. El caso base de `rutaDeServicio` agrega el nombre encontrado al arreglo que se construye al regresar.

Error común: aplicar el 10 % dentro de cada llamada daría resultados incorrectos. Por ejemplo, en Cirugías:

```text
Descuento repetido por rama: (280000 + 350000) * 0.9 + 150000 * 0.9
  = 567000 + 135000 = 702000
```

Parecería coincidir, pero si se aplica la multiplicación a cada nivel se vuelve a descontar la suma ya combinada. El cálculo correcto separa:

```text
Suma recursiva: 280000 + 350000 + 150000 = 780000
Descuento único: 780000 * 0.9 = 702000
```

## MiniReto 11: lista enlazada recursiva

Todas las operaciones recursivas usan `nodo === null` como caso base. `imprimirAlReves` llama primero a la cola y solo después imprime el nodo actual, por lo que la pila de llamadas conserva los nodos en memoria y actúa como una pila implícita.

Con una lista de 100.000 nodos, `tamanioRecursivo()` produjo `RangeError: Maximum call stack size exceeded`. La llamada no termina en el nivel más profundo antes de acumular marcos en la pila, por lo que se agota la memoria reservada a las llamadas.

Comparación:

| Operación | Iterativa tiempo | Iterativa memoria | Recursiva tiempo | Recursiva memoria |
|---|---:|---:|---:|---:|
| Tamaño | O(n) | O(1) | O(n) | O(n) |
| Costo total | O(n) | O(1) | O(n) | O(n) |
| Buscar | O(n) | O(1) | O(n) | O(n) |
| Imprimir al revés | O(n) con arreglo/pila | O(n) si usa arreglo | O(n) | O(n) |

Se mantiene la versión iterativa como oficial para tamaño, costo y búsqueda porque evita depender de la profundidad de la pila. `imprimirAlReves` puede usar recursión como ejercicio didáctico, pero en el motor oficial se puede usar el recorrido iterativo si se necesita estabilidad.

# MiniReto 12: lanzamiento de Patitas v1.0

Resumen de los 12 MiniRetos:

1. `Nodo` representó una atención clínica y permitió recorrer una cadena manualmente.
2. `ListaEnlazada` encapsuló cabeza, cola y tamaño con inserción constante.
3. Se agregaron búsqueda, inserción intermedia y eliminación con casos borde.
4. `RegistroClinico` integró historiales por mascota y produjo el reporte v0.1.
5. `Cola` implementó FIFO con cabeza y final en tiempo constante.
6. `Recepcion` atendió urgencias primero y calculó esperas por eventos.
7. `Pila` y `Editor` permitieron deshacer y rehacer acciones reversibles.
8. La simulación integrada publicó la recepción v0.2.
9. El catálogo recursivo contó, mostró y midió jerarquías.
10. Las búsquedas recursivas devolvieron rutas y calcularon paquetes.
11. La lista ganó operaciones recursivas que se compararon con las iterativas.
12. El motor se organizó por módulos, se agregó `demo.js` y se cerró la documentación.

Elecciones finales:

- Lista enlazada para historiales, porque mantiene inserciones extremas sin reasignar memoria.
- Cola para sala y recepción, porque la llegada y atención siguen FIFO.
- Pila para deshacer y rehacer, porque el historial de acciones sigue LIFO.
- Map en `RegistroClinico`, porque busca directamente por el nombre de la mascota.
- Recursión para el catálogo, porque su profundidad no está limitada a una cantidad fija de niveles.
- Versiones iterativas oficiales de la lista, porque son O(n) en tiempo y O(1) en memoria adicional.
