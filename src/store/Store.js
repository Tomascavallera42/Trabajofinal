"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Store = void 0;
var Database_1 = require("../database/Database");
var Tarea_1 = require("../models/Tarea");
var Store = /** @class */ (function () {
    function Store() {
        this.tareas = Database_1.Database.cargarTareas();
    }
    Store.prototype.obtenerTareas = function () {
        return this.tareas.filter(function (t) { return !t.eliminado; });
    };
    Store.prototype.agregarTarea = function (titulo, descripcion, fechaV, dif) {
        var t = new Tarea_1.Tarea(titulo, descripcion, fechaV, dif);
        this.tareas.push(t);
        Database_1.Database.guardarTareas(this.tareas);
        return t;
    };
    Store.prototype.eliminarTarea = function (id) {
        var tarea = this.tareas.find(function (t) { return t.id === id; });
        if (!tarea)
            return false;
        tarea.eliminado = true;
        Database_1.Database.guardarTareas(this.tareas);
        return true;
    };
    Store.prototype.ordenarPor = function (campo) {
        this.tareas.sort(function (a, b) {
            var A = a[campo];
            var B = b[campo];
            return A > B ? 1 : A < B ? -1 : 0;
        });
    };
 

    return Store;
}());


exports.Store = Store;
