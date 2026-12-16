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
