"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserStore = void 0;
var Usuario_1 = require("../models/Usuario");
var UserDatabase_1 = require("../database/UserDatabase");
var UserStore = /** @class */ (function () {
    function UserStore() {
        this.usuarios = UserDatabase_1.UserDatabase.cargarUsuarios();
    }
    UserStore.prototype.crearUsuario = function (nombre, email, rol) {
        var u = new Usuario_1.Usuario(nombre, email, rol);
        this.usuarios.push(u);
        UserDatabase_1.UserDatabase.guardarUsuarios(this.usuarios);
        return u;
    };
    UserStore.prototype.obtenerUsuarios = function () {
        return this.usuarios;
    };
    UserStore.prototype.desactivar = function (id) {
        var u = this.usuarios.find(function (x) { return x.id === id; });
        if (!u)
            return false;
        u.desactivar();
        UserDatabase_1.UserDatabase.guardarUsuarios(this.usuarios);
        return true;
    };
    UserStore.prototype.activar = function (id) {
        var u = this.usuarios.find(function (x) { return x.id === id; });
        if (!u)
            return false;
        u.activar();
        UserDatabase_1.UserDatabase.guardarUsuarios(this.usuarios);
        return true;
    };
    return UserStore;
}());
exports.UserStore = UserStore;
