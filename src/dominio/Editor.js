const Pila = require("../estructuras/Pila");
const RegistroClinico = require("./RegistroClinico");

class Editor {
  constructor(registroClinico = new RegistroClinico()) {
    this.registro = registroClinico;
    this.deshacerPila = new Pila();
    this.rehacerPila = new Pila();
  }

  agregar(mascota, atencion) {
    this.registro.registrarAtencion(mascota, atencion);
    this.deshacerPila.apilar({
      tipo: "agregar",
      mascota,
      atencion,
    });
    this.rehacerPila = new Pila();
    return atencion;
  }

  eliminar(mascota, condicion) {
    const historial = this.registro.obtenerHistorial(mascota);
    if (historial === null) {
      return null;
    }

    const datos = historial.aArreglo();
    const indice = datos.findIndex(condicion);
    if (indice === -1) {
      return null;
    }

    const atencion = historial.eliminar(condicion);
    if (atencion === null) {
      return null;
    }

    this.deshacerPila.apilar({
      tipo: "eliminar",
      mascota,
      atencion,
      indice,
    });
    this.rehacerPila = new Pila();
    return atencion;
  }

  deshacer() {
    if (this.deshacerPila.estaVacia()) {
      return false;
    }

    const accion = this.deshacerPila.desapilar();

    if (accion.tipo === "agregar") {
      const historial = this.registro.obtenerHistorial(accion.mascota);
      historial.eliminar((atencion) => atencion === accion.atencion);
    } else {
      this.restaurarEnIndice(
        accion.mascota,
        accion.indice,
        accion.atencion
      );
    }

    this.rehacerPila.apilar(accion);
    return true;
  }

  rehacer() {
    if (this.rehacerPila.estaVacia()) {
      return false;
    }

    const accion = this.rehacerPila.desapilar();

    if (accion.tipo === "agregar") {
      this.registro.registrarAtencion(accion.mascota, accion.atencion);
    } else {
      const historial = this.registro.obtenerHistorial(accion.mascota);
      historial.eliminar((atencion) => atencion === accion.atencion);
    }

    this.deshacerPila.apilar(accion);
    return true;
  }

  restaurarEnIndice(mascota, indice, atencion) {
    const historial = this.registro.obtenerHistorial(mascota);
    if (indice === 0) {
      historial.agregarAlInicio(atencion);
      return;
    }

    let vistos = 0;
    historial.insertarDespuesDe(
      () => {
        vistos += 1;
        return vistos === indice;
      },
      atencion
    );
  }
}

module.exports = Editor;
