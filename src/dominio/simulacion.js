const Recepcion = require("./Recepcion");
const Editor = require("./Editor");
const recepcion = new Recepcion();
const editor = new Editor();

const llegadas = [
  { mascota: "Toby", tipo: "General", motivo: "Control de vacunas", minutoLlegada: 480 },
  { mascota: "Max", tipo: "General", motivo: "Revisión de piel", minutoLlegada: 485 },
  { mascota: "Luna", tipo: "Urgencia", motivo: "Intoxicación", minutoLlegada: 490 },
  { mascota: "Simón", tipo: "General", motivo: "Corte de uñas", minutoLlegada: 500 },
  { mascota: "Kira", tipo: "Urgencia", motivo: "Herida en pata", minutoLlegada: 505 },
  { mascota: "Nala", tipo: "General", motivo: "Desparasitación", minutoLlegada: 520 },
  { mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar", minutoLlegada: 540 },
];

function formatearHora(minuto) {
  const hora = Math.floor(minuto / 60);
  const minutos = minuto % 60;
  return `${String(hora).padStart(2, "0")}:${String(minutos).padStart(2, "0")}`;
}

const atendidos = [];
let consultorioLibreEn = 480;
let indiceLlegada = 0;

for (let minuto = 480; minuto <= 621; minuto += 1) {
  while (
    indiceLlegada < llegadas.length &&
    llegadas[indiceLlegada].minutoLlegada === minuto
  ) {
    recepcion.registrarLlegada(llegadas[indiceLlegada]);
    indiceLlegada += 1;
  }

  if (minuto === consultorioLibreEn) {
    const siguiente = recepcion.llamarSiguiente();
    if (siguiente !== null) {
      atendidos.push({
        ...siguiente,
        minutoAtencion: minuto,
        espera: minuto - siguiente.minutoLlegada,
      });
      consultorioLibreEn = minuto + 20;
    }
  }
}

console.log("Reporte de atención del sábado:");
for (const atencion of atendidos) {
  console.log(
    `${atencion.mascota}: llegada ${formatearHora(atencion.minutoLlegada)}, ` +
      `atención ${formatearHora(atencion.minutoAtencion)}, ` +
      `espera ${atencion.espera} minutos`
  );
}

const urgencias = atendidos.filter((atencion) => atencion.tipo === "Urgencia");
const generales = atendidos.filter((atencion) => atencion.tipo === "General");

const promedio = (atenciones) =>
  atenciones.reduce((total, atencion) => total + atencion.espera, 0) /
  atenciones.length;

console.log(`Promedio urgencias: ${promedio(urgencias).toFixed(2)} minutos`);
console.log(`Promedio generales: ${promedio(generales).toFixed(2)} minutos`);

for (const atencion of atendidos) {
  if (atencion.mascota !== "Luna") {
    editor.agregar(atencion.mascota, atencion);
  }
}

const luna = atendidos.find((atencion) => atencion.mascota === "Luna");
editor.agregar("Mía", luna);
if (!editor.deshacer()) {
  throw new Error("No fue posible deshacer el registro equivocado.");
}
editor.agregar("Luna", luna);

console.log("\nHistorial actualizado:");
for (const mascota of ["Toby", "Luna", "Kira", "Rocky", "Max", "Simón", "Nala"]) {
  const historial = editor.registro.obtenerHistorial(mascota);
  console.log(
    `${mascota}: ${historial ? historial.obtenerTamanio() : 0} atención(es) registrada(s)`
  );
}

const mia = editor.registro.obtenerHistorial("Mía");
if (mia !== null && mia.obtenerTamanio() !== 0) {
  throw new Error("La atención equivocada sigue registrada en Mía.");
}

if (recepcion.llamarSiguiente() === null) {
  console.log("La sala está vacía. No hay consulta para llamar.");
}
