"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.tareasPorDificultad = exports.tareasPorEstado = exports.totalTareas = void 0;
var totalTareas = function (lista) { return lista.length; };
exports.totalTareas = totalTareas;
var tareasPorEstado = function (lista) {
    return lista.reduce(function (acc, tarea) {
        acc[tarea.estado] = (acc[tarea.estado] || 0) + 1;
        return acc;
    }, {});
};
exports.tareasPorEstado = tareasPorEstado;
var tareasPorDificultad = function (lista) {
    return lista.reduce(function (acc, tarea) {
        acc[tarea.dificultad] = (acc[tarea.dificultad] || 0) + 1;
        return acc;
    }, {});
};
exports.tareasPorDificultad = tareasPorDificultad;
