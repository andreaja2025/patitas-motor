const Nodo = require("../src/estructuras/Nodo");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");
const Cola = require("../src/estructuras/Cola");
const Pila = require("../src/estructuras/Pila");
const RegistroClinico = require("../src/dominio/RegistroClinico");
const Recepcion = require("../src/dominio/Recepcion");
const Editor = require("../src/dominio/Editor");
const {
  catalogo,
  contarServicios,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango,
} = require("../src/dominio/catalogo");

let fallas = 0;

function prueba(nombre, condicion) {
  if (condicion) {
    console.log(`OK: ${nombre}`);
  } else {
    console.log(`FALLA: ${nombre}`);
    fallas += 1;
  }
}

const nodo = new Nodo("atención");
prueba("Nodo guarda dato", nodo.dato === "atención" && nodo.siguiente === null);

const lista = new ListaEnlazada();
prueba("Lista vacía", lista.estaVacia() && lista.tamanio === 0);
lista.agregarAlFinal({ costo: 100 });
lista.agregarAlFinal({ costo: 200 });
prueba("Lista normal y cola", lista.cola.dato.costo === 200 && lista.obtenerTamanio() === 2);
prueba("Lista eliminación inexistente", lista.eliminar(() => false) === null);

const cola = new Cola();
cola.encolar("Toby");
cola.encolar("Luna");
prueba("Cola FIFO", cola.desencolar() === "Toby");
prueba("Cola vacía", new Cola().desencolar() === null);

const pila = new Pila();
pila.apilar("A");
pila.apilar("B");
prueba("Pila LIFO", pila.desapilar() === "B");
prueba("Pila vacía", new Pila().desapilar() === null);

const registro = new RegistroClinico();
registro.registrarAtencion("Lola", { motivo: "Control", costo: 40000 });
prueba("Registro normal", registro.obtenerHistorial("Lola").obtenerTamanio() === 1);
prueba("Registro inexistente", registro.obtenerHistorial("Toby") === null);

const recepcion = new Recepcion();
recepcion.registrarLlegada({ mascota: "Luna", tipo: "Urgencia" });
recepcion.registrarLlegada({ mascota: "Toby", tipo: "General" });
prueba("Recepción prioriza urgencia", recepcion.llamarSiguiente().mascota === "Luna");
prueba("Recepción vacía", new Recepcion().llamarSiguiente() === null);

const editor = new Editor();
editor.agregar("Lola", { motivo: "A" });
editor.deshacer();
prueba("Editor deshace", editor.registro.obtenerHistorial("Lola").obtenerTamanio() === 0);
editor.rehacer();
prueba("Editor rehace", editor.registro.obtenerHistorial("Lola").obtenerTamanio() === 1);

const cirugias = catalogo.subcategorias.find((item) => item.nombre === "Cirugías");
prueba("Catálogo cuenta", contarServicios(catalogo) === 9);
prueba("Catálogo servicio profundo", buscarServicio(catalogo, "Gata").precio === 280000);
prueba("Catálogo ruta inexistente", rutaDeServicio(catalogo, "Peluquería") === null);
prueba("Catálogo paquete", precioPaquete(cirugias) === 702000);
prueba(
  "Catálogo rango",
  serviciosEnRango(catalogo, 80000, 150000).length === 5
);

if (fallas > 0) {
  console.log(`FALLA: ${fallas} prueba(s) fallaron.`);
  process.exitCode = 1;
} else {
  console.log("OK: todas las pruebas finales.");
}
