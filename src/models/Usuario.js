"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Usuario = void 0;
var uuid_1 = require("uuid");
var Usuario = /** @class */ (function () {
    function Usuario(nombre, email, rol) {
        if (rol === void 0) { rol = "user"; }
        this.id = (0, uuid_1.v4)();
        this.nombre = nombre;
        this.email = email;
        this.rol = rol;
        this.activo = true;
    }
    Usuario.prototype.desactivar = function () {
        this.activo = false;
    };
    Usuario.prototype.activar = function () {
        this.activo = true;
    };
    Usuario.prototype.esAdmin = function () {
        return this.rol === "admin";
    };
    return Usuario;
}());
exports.Usuario = Usuario;
