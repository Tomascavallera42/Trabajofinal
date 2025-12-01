"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var menu_1 = require("./consola/menu");
var Store_1 = require("./store/Store");
var consultas_1 = require("./logic/consultas");
var estadisticas_1 = require("./logic/estadisticas");
var store = new Store_1.Store();
// Tu demo de pruebas sigue:
var nueva = store.agregarTarea("Estudiar PDEP", "Hacer el TP final", new Date("2025-12-10"), "alta");
console.log("Tarea creada:", nueva);
store.ordenarPor("titulo");
var todas = store.obtenerTareas();
console.log("Tareas altas:", (0, consultas_1.tareasAltas)(todas));
console.log("Tareas vencidas:", (0, consultas_1.tareasVencidas)(todas));
console.log("Total:", (0, estadisticas_1.totalTareas)(todas));
console.log("\n=== Iniciando consola ===");
(0, menu_1.iniciarConsola)();
