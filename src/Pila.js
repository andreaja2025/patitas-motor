const Nodo = require("./Nodo");

class Pila {
  constructor() {
    this.tope = null;
    this.cantidad = 0;
  }

  apilar(dato) {
    const nuevoNodo = new Nodo(dato);
    nuevoNodo.siguiente = this.tope;
    this.tope = nuevoNodo;
    this.cantidad += 1;
  }

  desapilar() {
    if (this.estaVacia()) {
      return null;
    }

    const nodo = this.tope;
    this.tope = nodo.siguiente;
    this.cantidad -= 1;
    nodo.siguiente = null;
    return nodo.dato;
  }

  verTope() {
    return this.estaVacia() ? null : this.tope.dato;
  }

  estaVacia() {
    return this.cantidad === 0;
  }

  tamanio() {
    return this.cantidad;
  }
}

module.exports = Pila;
