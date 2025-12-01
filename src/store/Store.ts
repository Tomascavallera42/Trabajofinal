import { Database } from "../database/Database";
import { Tarea, Dificultad } from "../models/Tarea";

export class Store {
    private tareas: Tarea[];

    constructor() {
        this.tareas = Database.cargarTareas();
    }

    obtenerTareas() {
        return this.tareas.filter(t => !t.eliminado);
    }

    agregarTarea(titulo: string, descripcion: string, fechaV: Date, dif: Dificultad): Tarea {
        const t = new Tarea(titulo, descripcion, fechaV, dif);
        this.tareas.push(t);
        Database.guardarTareas(this.tareas);
        return t;
    }

    eliminarTarea(id: string) {
        const tarea = this.tareas.find(t => t.id === id);
        if (!tarea) return false;
        tarea.eliminado = true;
        Database.guardarTareas(this.tareas);
        return true;
    }

    ordenarPor(campo: keyof Tarea) {
        this.tareas.sort((a, b) => {
            const A = a[campo];
            const B = b[campo];
            return A > B ? 1 : A < B ? -1 : 0;
        });
    }
}
