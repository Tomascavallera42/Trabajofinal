"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.tareasVencidas = exports.tareasRelacionadas = exports.tareasAltas = exports.estaVencida = exports.esAlta = void 0;
var esAlta = function (t) { return t.dificultad === "alta"; };
exports.esAlta = esAlta;
var estaVencida = function (t) { return t.fechaVencimiento < new Date(); };
exports.estaVencida = estaVencida;
var tareasAltas = function (lista) { return lista.filter(exports.esAlta); };
exports.tareasAltas = tareasAltas;
var tareasRelacionadas = function (lista, tarea) {
    return lista.filter(function (t) { return t.id !== tarea.id && t.dificultad === tarea.dificultad; });
};
exports.tareasRelacionadas = tareasRelacionadas;
var tareasVencidas = function (lista) { return lista.filter(exports.estaVencida); };
exports.tareasVencidas = tareasVencidas;
