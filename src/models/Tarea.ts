import { v4 as uuidv4 } from "uuid";

export type EstadoTarea = "pendiente" | "en_progreso" | "completada";
export type Dificultad = "baja" | "media" | "alta";

export class Tarea {
    readonly id: string;
    titulo: string;
    descripcion: string;
    fechaCreacion: Date;
    fechaVencimiento: Date;
    dificultad: Dificultad;
    estado: EstadoTarea;
    eliminado: boolean;

    constructor(
        titulo: string,
        descripcion: string,
        fechaVencimiento: Date,
        dificultad: Dificultad
    ) {
        this.id = uuidv4();
        this.titulo = titulo;
        this.descripcion = descripcion;
        this.fechaCreacion = new Date();
        this.fechaVencimiento = fechaVencimiento;
        this.dificultad = dificultad;
        this.estado = "pendiente";
        this.eliminado = false;
    }

    static fromJSON(obj: any): Tarea {
        const tarea = new Tarea(
            obj.titulo,
            obj.descripcion,
            new Date(obj.fechaVencimiento),
            obj.dificultad
        );

        
        (tarea as any).id = obj.id; 
        tarea.fechaCreacion = new Date(obj.fechaCreacion);
        tarea.estado = obj.estado;
        tarea.eliminado = obj.eliminado;

        return tarea;
    }

    marcarComoEliminada() {
        this.eliminado = true;
    }

    completar() {
        this.estado = "completada";
    }

    iniciar() {
        this.estado = "en_progreso";
    }
}
