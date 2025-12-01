"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.iniciarConsola = iniciarConsola;
var readline = require("readline");
var Store_1 = require("../store/Store");
var rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
var store = new Store_1.Store();
function preguntar(texto) {
    return new Promise(function (resolve) { return rl.question(texto, resolve); });
}
function menuPrincipal() {
    return __awaiter(this, void 0, void 0, function () {
        var opcion, _a, titulo, desc, fecha, dif, idEdit, nuevaDesc, nuevaFecha, idDel, elim;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    console.log("\n=== MENU DE TAREAS ===");
                    console.log("1) Ver tareas");
                    console.log("2) Crear tarea");
                    console.log("3) Editar tarea");
                    console.log("4) Eliminar tarea");
                    console.log("0) Salir");
                    return [4 /*yield*/, preguntar("Opcion: ")];
                case 1:
                    opcion = _b.sent();
                    _a = opcion;
                    switch (_a) {
                        case "1": return [3 /*break*/, 2];
                        case "2": return [3 /*break*/, 3];
                        case "3": return [3 /*break*/, 8];
                        case "4": return [3 /*break*/, 12];
                        case "0": return [3 /*break*/, 14];
                    }
                    return [3 /*break*/, 15];
                case 2:
                    console.table(store.obtenerTareas());
                    return [3 /*break*/, 16];
                case 3: return [4 /*yield*/, preguntar("Titulo: ")];
                case 4:
                    titulo = _b.sent();
                    return [4 /*yield*/, preguntar("Descripcion: ")];
                case 5:
                    desc = _b.sent();
                    return [4 /*yield*/, preguntar("Fecha (YYYY-MM-DD): ")];
                case 6:
                    fecha = _b.sent();
                    return [4 /*yield*/, preguntar("Dificultad (baja | media | alta): ")];
                case 7:
                    dif = _b.sent();
                    store.agregarTarea(titulo, desc, new Date(fecha), dif);
                    console.log("Tarea creada!");
                    return [3 /*break*/, 16];
                case 8: return [4 /*yield*/, preguntar("ID de la tarea: ")];
                case 9:
                    idEdit = _b.sent();
                    return [4 /*yield*/, preguntar("Nueva descripcion: ")];
                case 10:
                    nuevaDesc = _b.sent();
                    return [4 /*yield*/, preguntar("Nueva fecha (YYYY-MM-DD): ")];
                case 11:
                    nuevaFecha = _b.sent();
                    return [3 /*break*/, 16];
                case 12: return [4 /*yield*/, preguntar("ID a eliminar: ")];
                case 13:
                    idDel = _b.sent();
                    elim = store.eliminarTarea(idDel);
                    console.log(elim ? "Eliminada" : "No existe");
                    return [3 /*break*/, 16];
                case 14:
                    console.log("Saliendo...");
                    rl.close();
                    return [2 /*return*/];
                case 15:
                    console.log("Opcion invalida");
                    _b.label = 16;
                case 16:
                    menuPrincipal();
                    return [2 /*return*/];
            }
        });
    });
}
function iniciarConsola() {
    menuPrincipal();
}
