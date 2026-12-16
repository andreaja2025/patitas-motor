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
