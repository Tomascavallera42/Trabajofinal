"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Tarea = void 0;
var uuid_1 = require("uuid");
var Tarea = /** @class */ (function () {
    function Tarea(titulo, descripcion, fechaVencimiento, dificultad) {
        this.id = (0, uuid_1.v4)();
        this.titulo = titulo;
        this.descripcion = descripcion;
        this.fechaCreacion = new Date();
        this.fechaVencimiento = fechaVencimiento;
        this.dificultad = dificultad;
        this.estado = "pendiente";
        this.eliminado = false;
    }
    // 🔥 NUEVO: reconstruir Tarea desde JSON
    Tarea.fromJSON = function (obj) {
        var tarea = new Tarea(obj.titulo, obj.descripcion, new Date(obj.fechaVencimiento), obj.dificultad);
        // restauramos datos que vienen del JSON
        tarea.id = obj.id; // override id readonly de forma controlada
        tarea.fechaCreacion = new Date(obj.fechaCreacion);
        tarea.estado = obj.estado;
        tarea.eliminado = obj.eliminado;
        return tarea;
    };
    Tarea.prototype.marcarComoEliminada = function () {
        this.eliminado = true;
    };
    Tarea.prototype.completar = function () {
        this.estado = "completada";
    };
    Tarea.prototype.iniciar = function () {
        this.estado = "en_progreso";
    };
    return Tarea;
}());
exports.Tarea = Tarea;
