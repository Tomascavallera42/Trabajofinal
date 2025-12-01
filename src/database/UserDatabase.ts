import { leerJSON, guardarJSON } from "../utils/FileSystem";
import { Usuario } from "../models/Usuario";

export class UserDatabase {
    private static path = "usuarios.json";

    static cargarUsuarios(): Usuario[] {
        const data = leerJSON<any>(this.path);
        if (!Array.isArray(data)) return [];

        return data.map(obj => {
            const u = new Usuario(obj.nombre, obj.email, obj.rol);
            (u as any).id = obj.id;
            u.activo = obj.activo;
            return u;
        });
    }

    static guardarUsuarios(usuarios: Usuario[]) {
        guardarJSON(this.path, usuarios);
    }
}
