"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserDatabase = void 0;
var FileSystem_1 = require("../utils/FileSystem");
var Usuario_1 = require("../models/Usuario");
var UserDatabase = /** @class */ (function () {
    function UserDatabase() {
    }
    UserDatabase.cargarUsuarios = function () {
        var data = (0, FileSystem_1.leerJSON)(this.path);
        if (!Array.isArray(data))
            return [];
        return data.map(function (obj) {
            var u = new Usuario_1.Usuario(obj.nombre, obj.email, obj.rol);
            u.id = obj.id;
            u.activo = obj.activo;
            return u;
        });
    };
    UserDatabase.guardarUsuarios = function (usuarios) {
        (0, FileSystem_1.guardarJSON)(this.path, usuarios);
    };
    UserDatabase.path = "usuarios.json";
    return UserDatabase;
}());
exports.UserDatabase = UserDatabase;
