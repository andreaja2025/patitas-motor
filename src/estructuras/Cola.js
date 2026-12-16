const Nodo = require("./Nodo");

class Cola {
  constructor() {
    this.frente = null;
    this.final = null;
    this.cantidad = 0;
  }

  encolar(dato) {
    const nuevoNodo = new Nodo(dato);

    if (this.estaVacia()) {
      this.frente = nuevoNodo;
      this.final = nuevoNodo;
    } else {
      this.final.siguiente = nuevoNodo;
      this.final = nuevoNodo;
    }

    this.cantidad += 1;
  }

  desencolar() {
    if (this.estaVacia()) {
      return null;
    }

    const nodo = this.frente;
    this.frente = nodo.siguiente;
    this.cantidad -= 1;

    if (this.cantidad === 0) {
      this.final = null;
    }

    nodo.siguiente = null;
    return nodo.dato;
  }

  verFrente() {
    return this.estaVacia() ? null : this.frente.dato;
  }

  estaVacia() {
    return this.cantidad === 0;
  }

  tamanio() {
    return this.cantidad;
  }
}

module.exports = Cola;
