import { Tarea } from "../models/Tarea";

export const esAlta = (t: Tarea) => t.dificultad === "alta";
export const estaVencida = (t: Tarea) => t.fechaVencimiento < new Date();

export const tareasAltas = (lista: Tarea[]) => lista.filter(esAlta);

export const tareasRelacionadas = (lista: Tarea[], tarea: Tarea) =>
    lista.filter(t => t.id !== tarea.id && t.dificultad === tarea.dificultad);

export const tareasVencidas = (lista: Tarea[]) => lista.filter(estaVencida);
