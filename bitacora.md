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
