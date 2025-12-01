import { v4 as uuidv4 } from "uuid";

export type Rol = "admin" | "user";

export class Usuario {
    readonly id: string;
    nombre: string;
    email: string;
    rol: Rol;
    activo: boolean;

    constructor(nombre: string, email: string, rol: Rol = "user") {
        this.id = uuidv4();
        this.nombre = nombre;
        this.email = email;
        this.rol = rol;
        this.activo = true;
    }

    desactivar() {
        this.activo = false;
    }

    activar() {
        this.activo = true;
    }

    esAdmin(): boolean {
        return this.rol === "admin";
    }
}
