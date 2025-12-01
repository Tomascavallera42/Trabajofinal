import { leerJSON, guardarJSON } from "../utils/FileSystem";
import { Tarea } from "../models/Tarea";

export class Database {
    private static path = "tareas.json";

    static cargarTareas(): Tarea[] {
        const data = leerJSON<any>(this.path);

        if (!Array.isArray(data)) return [];

       
        return data.map(obj => Tarea.fromJSON(obj));
    }

    static guardarTareas(tareas: Tarea[]): void {
        guardarJSON(
            this.path,
            tareas.map(t => ({
                id: t.id,
                titulo: t.titulo,
                descripcion: t.descripcion,
                fechaCreacion: t.fechaCreacion.toISOString(),
                fechaVencimiento: t.fechaVencimiento.toISOString(),
                dificultad: t.dificultad,
                estado: t.estado,
                eliminado: t.eliminado
            }))
        );
    }
}
