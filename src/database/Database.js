"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Database = void 0;
var FileSystem_1 = require("../utils/FileSystem");
var Tarea_1 = require("../models/Tarea");
var Database = /** @class */ (function () {
    function Database() {
    }
    Database.cargarTareas = function () {
        var data = (0, FileSystem_1.leerJSON)(this.path);
        // Si el archivo está vacío o corrupto, devolvemos lista vacía
        if (!Array.isArray(data))
            return [];
        // Convertimos cada objeto plain en una instancia real de Tarea
        return data.map(function (obj) { return Tarea_1.Tarea.fromJSON(obj); });
    };
    Database.guardarTareas = function (tareas) {
        (0, FileSystem_1.guardarJSON)(this.path, tareas.map(function (t) { return ({
            id: t.id,
            titulo: t.titulo,
            descripcion: t.descripcion,
            fechaCreacion: t.fechaCreacion.toISOString(),
            fechaVencimiento: t.fechaVencimiento.toISOString(),
            dificultad: t.dificultad,
            estado: t.estado,
            eliminado: t.eliminado
        }); }));
    };
    Database.path = "tareas.json";
    return Database;
}());
exports.Database = Database;
