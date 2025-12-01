import { iniciarConsola } from "./consola/menu";
import { Store } from "./store/Store";
import { tareasAltas, tareasVencidas } from "./logic/consultas";
import { totalTareas } from "./logic/estadisticas";

const store = new Store();

// Tu demo de pruebas sigue:
const nueva = store.agregarTarea(
    "Estudiar PDEP",
    "Hacer el TP final",
    new Date("2025-12-10"),
    "alta"
);

console.log("Tarea creada:", nueva);

store.ordenarPor("titulo");

const todas = store.obtenerTareas();
console.log("Tareas altas:", tareasAltas(todas));
console.log("Tareas vencidas:", tareasVencidas(todas));
console.log("Total:", totalTareas(todas));

console.log("\n=== Iniciando consola ===");
iniciarConsola();
