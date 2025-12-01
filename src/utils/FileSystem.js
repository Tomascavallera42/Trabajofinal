"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.leerJSON = leerJSON;
exports.guardarJSON = guardarJSON;
var fs_1 = require("fs");
/**
 * Lee un archivo JSON y devuelve un array tipado.
 */
function leerJSON(path) {
    if (!(0, fs_1.existsSync)(path))
        return [];
    var data = (0, fs_1.readFileSync)(path, "utf-8");
    try {
        return JSON.parse(data);
    }
    catch (_a) {
        return [];
    }
}
/**
 * Guarda un array de datos en un archivo JSON.
 */
function guardarJSON(path, data) {
    (0, fs_1.writeFileSync)(path, JSON.stringify(data, null, 2), "utf-8");
}
