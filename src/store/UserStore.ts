import { Usuario } from "../models/Usuario";
import { UserDatabase } from "../database/UserDatabase";

export class UserStore {
    private usuarios: Usuario[];

    constructor() {
        this.usuarios = UserDatabase.cargarUsuarios();
    }

    crearUsuario(nombre: string, email: string, rol: "admin" | "user") {
        const u = new Usuario(nombre, email, rol);
        this.usuarios.push(u);
        UserDatabase.guardarUsuarios(this.usuarios);
        return u;
    }

    obtenerUsuarios() {
        return this.usuarios;
    }

    desactivar(id: string) {
        const u = this.usuarios.find(x => x.id === id);
        if (!u) return false;
        u.desactivar();
        UserDatabase.guardarUsuarios(this.usuarios);
        return true;
    }

    activar(id: string) {
        const u = this.usuarios.find(x => x.id === id);
        if (!u) return false;
        u.activar();
        UserDatabase.guardarUsuarios(this.usuarios);
        return true;
    }
}
